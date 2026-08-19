import { Layout } from "@/components/Layout";
import { AccentPill, AccentWord, HairlinePill } from "@/components/marketing";
import { ChangeEvent, FormEvent, useState } from "react";

const fieldClass =
  "w-full min-w-0 bg-[#f7f4ef] border border-[rgba(13,12,11,0.10)] rounded-[12px] px-[15px] py-[13px] text-[14px] text-[#0d0c0b] outline-none focus:border-[rgba(13,12,11,0.25)]";
const labelClass =
  "text-[10px] font-semibold tracking-[0.1em] uppercase text-[rgba(13,12,11,0.42)]";

const CHECK_SIZES = [
  "Under $50,000",
  "$50,000 – $100,000",
  "$100,000 – $250,000",
  "Over $250,000",
  "Depends on the deal",
];

const ACCREDITATION = [
  "Income: over $200k individually for the last two years",
  "Income: over $300k jointly for the last two years",
  "Net worth over $1M, excluding primary residence",
  "Series 7, 65, or 82 license holder",
  "Entity with over $5M in assets",
  "Not sure — I'd like to discuss it",
];

const TIMELINES = ["Ready now", "Next 30 days", "Next quarter", "Just watching for now"];

export default function Qualify() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    checkSize: CHECK_SIZES[0],
    accreditation: ACCREDITATION[0],
    timeline: TIMELINES[0],
    referral: "",
  });

  const set = (key: keyof typeof form) => (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setError("");
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.accreditation) {
      setError("Name, email, and accreditation basis are required.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    setSubmitting(true);
    try {
      const unsure = form.accreditation.startsWith("Not sure");
      const response = await fetch("/api/qualify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          isAccredited: !unsure,
          capitalRange: form.checkSize,
          investmentTimeline: form.timeline,
          primaryInterest: form.referral.trim()
            ? `${form.accreditation} · Heard: ${form.referral.trim()}`
            : form.accreditation,
        }),
      });
      const contentType = response.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        throw new Error("Server returned an invalid response. Please try again.");
      }
      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to submit form");
      }
      setSubmitted(true);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout transparentNavDark creamShell>
      <div className="bg-[#f7f4ef] text-[#0d0c0b]">
        <section className="px-6 pt-[72px] pb-24">
          <div className="max-w-[1160px] mx-auto grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-14 items-start">
            <div>
              <div className="mb-6">
                <AccentPill />
              </div>
              <h1
                className="font-bold tracking-[-0.03em] leading-[0.98] m-0 mb-5"
                style={{ fontSize: "clamp(38px,4.2vw,54px)" }}
              >
                Request <AccentWord>access.</AccentWord>
              </h1>
              <p className="text-[16px] leading-[1.75] text-[rgba(13,12,11,0.62)] m-0 mb-7 text-pretty">
                Verified investors see full underwriting on every open deal: purchase price, line-item rehab budget,
                comparable sales, contractor bids, timeline, and exit math. Two minutes now, an answer within one
                business day.
              </p>
              <div className="border-t border-[rgba(13,12,11,0.10)] pt-[22px] flex flex-col gap-3.5">
                <div className="text-[14px] leading-[1.7] text-[rgba(13,12,11,0.62)]">
                  No auto-approval. We read every request.
                </div>
                <div className="text-[14px] leading-[1.7] text-[rgba(13,12,11,0.62)]">
                  No obligation, and no deal access until we speak.
                </div>
                <div className="text-[14px] leading-[1.7] text-[rgba(13,12,11,0.62)]">
                  We never publish investor names.
                </div>
              </div>
            </div>

            {submitted ? (
              <div className="bg-white border border-[rgba(13,12,11,0.06)] rounded-[20px] p-11 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
                <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#16a34a] mb-3.5">
                  Request received
                </div>
                <h2 className="text-[28px] font-bold tracking-[-0.02em] m-0 mb-3">We&apos;ll be in touch tomorrow.</h2>
                <p className="text-[15px] leading-[1.75] text-[rgba(13,12,11,0.62)] m-0 mb-[22px] max-w-[520px] text-pretty">
                  Someone reads every request personally. Expect a reply within one business day to verify accreditation
                  and talk through what kind of deal fits. Access to the portal follows that conversation.
                </p>
                <HairlinePill href="/track-record" testId="button-read-track-record">
                  Read the track record while you wait →
                </HairlinePill>
              </div>
            ) : (
              <form
                onSubmit={onSubmit}
                className="bg-white border border-[rgba(13,12,11,0.06)] rounded-[20px] p-8 shadow-[0_2px_8px_rgba(0,0,0,0.04)] grid grid-cols-1 md:grid-cols-2 gap-[18px]"
              >
                <div className="flex flex-col gap-[7px] min-w-0">
                  <label className={labelClass} htmlFor="input-q-name">
                    Name
                  </label>
                  <input
                    id="input-q-name"
                    required
                    data-testid="input-q-name"
                    placeholder="Full name"
                    className={fieldClass}
                    value={form.name}
                    onChange={set("name")}
                  />
                </div>
                <div className="flex flex-col gap-[7px] min-w-0">
                  <label className={labelClass} htmlFor="input-q-email">
                    Email
                  </label>
                  <input
                    id="input-q-email"
                    required
                    type="email"
                    data-testid="input-q-email"
                    placeholder="you@example.com"
                    className={fieldClass}
                    value={form.email}
                    onChange={set("email")}
                  />
                </div>
                <div className="flex flex-col gap-[7px] min-w-0">
                  <label className={labelClass} htmlFor="input-q-phone">
                    Phone
                  </label>
                  <input
                    id="input-q-phone"
                    data-testid="input-q-phone"
                    placeholder="(478) 555-0142"
                    className={fieldClass}
                    value={form.phone}
                    onChange={set("phone")}
                  />
                </div>
                <div className="flex flex-col gap-[7px] min-w-0">
                  <label className={labelClass} htmlFor="select-check-size">
                    Typical check size
                  </label>
                  <select
                    id="select-check-size"
                    data-testid="select-check-size"
                    className={fieldClass}
                    value={form.checkSize}
                    onChange={set("checkSize")}
                  >
                    {CHECK_SIZES.map((opt) => (
                      <option key={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
                <div className="md:col-span-2 flex flex-col gap-[7px] min-w-0">
                  <label className={labelClass} htmlFor="select-accreditation">
                    Accreditation basis
                  </label>
                  <select
                    id="select-accreditation"
                    required
                    data-testid="select-accreditation"
                    className={fieldClass}
                    value={form.accreditation}
                    onChange={set("accreditation")}
                  >
                    {ACCREDITATION.map((opt) => (
                      <option key={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-col gap-[7px] min-w-0">
                  <label className={labelClass} htmlFor="select-timeline">
                    Timeline
                  </label>
                  <select
                    id="select-timeline"
                    data-testid="select-timeline"
                    className={fieldClass}
                    value={form.timeline}
                    onChange={set("timeline")}
                  >
                    {TIMELINES.map((opt) => (
                      <option key={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-col gap-[7px] min-w-0">
                  <label className={labelClass} htmlFor="input-referral">
                    How did you hear about us?
                  </label>
                  <input
                    id="input-referral"
                    data-testid="input-referral"
                    placeholder="Referral, search, event"
                    className={fieldClass}
                    value={form.referral}
                    onChange={set("referral")}
                  />
                </div>
                {error ? (
                  <p className="md:col-span-2 text-[13px] text-[#e8432d] m-0" role="alert">
                    {error}
                  </p>
                ) : null}
                <div className="md:col-span-2 flex items-center gap-[18px] flex-wrap">
                  <button
                    type="submit"
                    data-testid="button-submit-qualify"
                    disabled={submitting}
                    className="bg-[#0d0c0b] hover:bg-[#e8432d] text-white font-semibold text-[14px] px-7 py-3.5 rounded-[12px] cursor-pointer transition-colors disabled:opacity-60"
                  >
                    {submitting ? "Sending…" : "Request Access →"}
                  </button>
                  <span className="text-[12px] text-[rgba(13,12,11,0.42)]">We respond within one business day.</span>
                </div>
                <p className="md:col-span-2 text-[11px] leading-[1.7] text-[rgba(13,12,11,0.42)] m-0 text-pretty">
                  This is not an offer to sell or a solicitation of an offer to buy any security. Investment
                  opportunities are available to verified accredited investors only. Past results are not indicative of
                  future performance; real estate investment involves risk, including loss of principal.
                </p>
              </form>
            )}
          </div>
        </section>
      </div>
    </Layout>
  );
}
