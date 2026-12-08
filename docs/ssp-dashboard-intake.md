# SSP Dashboard → Incoming Deals

Receiving code: server/incomingDeals.ts. Admin → Incoming Deals provides photo uploads, Save Draft, and Publish to Marketplace.

This receiving implementation does not activate delivery or modify SSP Dashboard. No historical backfill is authorized. No alert emails are sent by intake or publication.

## Sender contract

POST `/api/integrations/ssp-dashboard/leads` on the **confirmed published origin of this app**. Do not assume a domain from the dashboard handoff. Configure the final HTTPS origin after deployment.

Both apps need the same server-only `SSP_DASHBOARD_WEBHOOK_SECRET`, configured through their secret managers. No value is included here.

Headers:
- Content-Type: application/json
- x-ssp-timestamp: current Unix seconds, 10 digits
- x-ssp-signature: lowercase hex HMAC-SHA256 of `timestamp + "." + exact request body bytes`, using the shared secret

Timestamp tolerance: 5 minutes. Re-sign each retry with a fresh timestamp, retaining the eventId and sourceProjectId.

Body allowlist (unknown fields rejected):

```json
{
  "source": "ssp-dashboard",
  "eventId": "11111111-1111-4111-8111-111111111111",
  "eventType": "lead.created",
  "sourceProjectId": "22222222-2222-4222-8222-222222222222",
  "createdAt": "2026-10-21T12:00:00Z",
  "status": "LEAD",
  "address": "Example address",
  "street": "Optional street",
  "city": "Optional city",
  "state": "GA",
  "zip": "00000",
  "dealType": "REO",
  "origin": "manual"
}
```

Allowed dealType: HUD, REO, AUCTION, OFF_MARKET. These classifications stay in the admin queue payload, not the public property record.
Allowed origin: manual, bulk, tracked_bid. Bid-origin projects additionally require `confirmedWon: true`, verified by the sender against actual winning-bid state. Never send the tracked-bids list.

201: `{id, duplicate:false}`. Duplicate source + project UUID: 200 `{id, duplicate:true}`, without overwriting admin edits/photos or re-publishing. Event UUID collisions between different projects return 409.
400: invalid body; 401: invalid/expired signature; 413: body over 16 KiB; 429: rate limited, Retry-After:60; 503: secret not configured; 500: delivery failed.
Retry network errors, 429 and 5xx with exponential backoff and jitter. Investigate 400/401/409 rather than retrying unchanged indefinitely. Current rate limit is 120 requests/minute per server process.

## Required dashboard implementation

Write a durable outbound event in the **same database transaction** as creation of each new eligible LEAD project, including manual and bulk paths. Confirm bid-origin projects are winning purchases before enqueueing. Do not trigger from arbitrary tracked-bid creation or later status changes.

A background worker delivers and marks events successful only on 200/201. Keep the event pending during marketplace outages; never block successful local project creation on HTTP delivery. Preserve the UUID across retries. Do not send internal finances, documents, credentials, or the full project object.

No edit/delete synchronization, initial historical backfill, or automatic publication is included.

## Storage and publication

The receiver creates the additive incoming_deals table on startup; it is also declared in shared/schema.ts. This table is separate from properties and never included in public listing APIs. Draft editing permits incomplete property data. Publication validates required fields and a main photo, inserts one property and records its ID atomically with a row lock. Repeated publication returns the existing property ID. Admin routes use existing administrator authorization.

## Activation checks

Use synthetic events first: valid delivery, duplicate/retry, altered body, stale signature, non-LEAD event, unknown fields, losing/pending tracked bid, incomplete publication, repeated publication, and guest access to all admin endpoints. Confirm no public listing exists until explicit publication and sender outages retain a pending event. Do not backfill real leads during testing.

## Pull from SSP HQ (photos and details)

Admin → Incoming Deals → open a deal → **Pull from SSP HQ** copies, from the SSP HQ dashboard:
photos (the cover becomes the main photo when none is set), street, city, state, zip, closing date
(SSP HQ acquisition date), purchase price, and target sale price (into the comparable sale estimate,
`bpoValue`). It fills blank fields only, never overwrites typed values, and never publishes. Photos
are copied into this site's object storage; each SSP HQ photo is copied once (`pulled_photos`).
Press it again after adding photos in SSP HQ to bring the new ones over.

Server route: `POST /api/admin/incoming-deals/:id/pull` (admin only). It calls SSP HQ's read-only
feed, `GET /api/marketplace-feed/projects/:sourceProjectId` and `.../photos/:photoId`, signed with
the same `SSP_DASHBOARD_WEBHOOK_SECRET`: `x-ssp-timestamp` (Unix seconds) and `x-ssp-signature` =
hex HMAC-SHA256 of `timestamp + ".GET " + path`. SSP HQ answers only for deals it already sent to
this queue, and only while `SSP_MARKETPLACE_DELIVERY_ENABLED=true` there.

Website secrets: `SSP_DASHBOARD_WEBHOOK_SECRET` and `SSP_HQ_ORIGIN` (the dashboard's published
HTTPS origin, no path). Tests: `npx tsx --test server/sspHqPull.test.ts`.
