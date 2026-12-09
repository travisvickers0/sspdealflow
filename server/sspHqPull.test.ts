// Run with: npx tsx --test server/sspHqPull.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { createHmac } from "crypto";
import { feedDeal, feedPath, mergeDraft, signedGetHeaders, sspHqOrigin } from "./sspHqPull";

const deal = feedDeal.parse({
  sourceProjectId: "22222222-2222-4222-8222-222222222222", address: "1 Test St", city: "Mesa", state: "AZ",
  zip: "85201", closingDate: "2026-12-20", purchasePrice: 123457, targetSalePrice: 210000,
  photos: [{ id: "a".repeat(24), cover: true }, { id: "b".repeat(24), cover: false }],
});

test("feed shape is strict and refuses extra fields", () => {
  assert.equal(feedDeal.safeParse({ ...deal, caseNumber: "481-1" }).success, false);
  assert.equal(feedDeal.safeParse({ ...deal, photos: [{ id: "../x", cover: true }] }).success, false);
});

test("origin must be a bare https origin", () => {
  assert.equal(sspHqOrigin("https://hq.example.com"), "https://hq.example.com");
  assert.equal(sspHqOrigin("https://hq.example.com/"), "https://hq.example.com");
  for (const bad of [undefined, "", "http://hq.example.com", "https://hq.example.com/api", "https://u:p@hq.example.com", "nope"]) {
    assert.equal(sspHqOrigin(bad), null);
  }
});

test("signature matches what SSP HQ checks", () => {
  const path = feedPath(deal.sourceProjectId, "a".repeat(24));
  assert.equal(path, `/api/marketplace-feed/projects/${deal.sourceProjectId}/photos/${"a".repeat(24)}`);
  const h = signedGetHeaders("secret", path, 1765200000_000);
  assert.equal(h["x-ssp-timestamp"], "1765200000");
  assert.equal(h["x-ssp-signature"], createHmac("sha256", "secret").update(`1765200000.GET ${path}`).digest("hex"));
});

test("fills blanks only and keeps typed values", () => {
  const { draft, filled } = mergeDraft({ address: "1 Test Street", city: "", purchasePrice: 99000 }, deal, []);
  assert.equal(draft.address, "1 Test Street");
  assert.equal(draft.city, "Mesa");
  assert.equal(draft.purchasePrice, 99000);
  assert.equal(draft.bpoValue, 210000);
  assert.equal(draft.closingDate, "2026-12-20");
  assert.equal(draft.estimatedEquity, 210000 - 99000);
  assert.deepEqual(filled.sort(), ["bpoValue", "city", "closingDate", "estimatedEquity", "state", "zip"]);
});

test("cover becomes main photo, others go to the gallery, no duplicates", () => {
  const photos = [{ url: "/objects/photos/2.jpg", cover: false }, { url: "/objects/photos/1.jpg", cover: true }];
  const first = mergeDraft({}, deal, photos).draft;
  assert.equal(first.mainPhotoUrl, "/objects/photos/1.jpg");
  assert.deepEqual(first.galleryPhotoUrls, ["/objects/photos/2.jpg"]);
  const kept = mergeDraft({ mainPhotoUrl: "/objects/photos/mine.jpg", galleryPhotoUrls: ["/objects/photos/2.jpg"] }, deal, photos).draft;
  assert.equal(kept.mainPhotoUrl, "/objects/photos/mine.jpg");
  assert.deepEqual(kept.galleryPhotoUrls, ["/objects/photos/2.jpg", "/objects/photos/1.jpg"]);
});

test("equity is sale estimate minus purchase, and a typed value is kept", () => {
  assert.equal(mergeDraft({}, deal, []).draft.estimatedEquity, 210000 - 123457);
  assert.equal(mergeDraft({ estimatedEquity: 5 }, deal, []).draft.estimatedEquity, 5);
});
