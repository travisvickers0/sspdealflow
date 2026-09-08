import { FormEvent, useState } from "react";
import { Link } from "wouter";
import { Layout } from "@/components/Layout";
import { Accent, Disclaimer, Eyebrow } from "@/components/ssp";
import { DISCLAIMERS, FORM_OPTIONS } from "@/content";
import { trackEvent } from "@/lib/analytics";
import { posthog } from "@/lib/posthog";

const inputClass = "min-h-[50px] w-full min-w-0 rounded-[var(--radius-button)] border border-ink-hairline bg-paper px-[15px] text-base text-ink outline-none transition-colors focus:border-brand-accent";
const labelClass = "text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-caption";

export default function Qualify() {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    const values = Object.fromEntries(new FormData(event.currentTarget).entries());
    const basis = String(values.accreditationBasis);
    const metaEventId = typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `lead-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    try {
      // TODO: wire the accepted lead into third-party Rule 506(c) accreditation verification.
      const response = await fetch("/api/qualify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: values.fullName,
          email: values.email,
          phone: values.phone,
          isAccredited: !basis.startsWith("Not sure"),
          capitalRange: values.capitalRange,
          investmentTimeline: values.investmentTimeline,
          primaryInterest: `${basis}${values.referral ? ` · ${values.referral}` : ""}`,
          couponPreference: values.couponPreference,
          fundingSource: values.fundingSource,
          existingPartner: values.existingPartner,
          metaEventId,
        }),
      });
      if (!response.ok) throw new Error("Your request could not be sent.");
      trackEvent("investor_access_requested", { location: "qualification_form" });
      try {
        window.gtag?.("event", "request_overview");
      } catch {
        // Analytics must never interrupt a successful request.
      }
      try {
        posthog.capture("request_overview");
      } catch {
        // Analytics must never interrupt a successful request.
      }
      try {
        const fbq = (window as typeof window & {
          fbq?: (
            action: string,
            event: string,
            params?: Record<string, unknown>,
            options?: { eventID?: string },
          ) => void;
        }).fbq;
        fbq?.("track", "Lead", {}, { eventID: metaEventId });
      } catch {
        // Analytics must never interrupt a successful request.
      }
      setSent(true);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Your request could not be sent.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout>
      <section className="px-5 pb-24 pt-12 lg:px-6 lg:pt-[72px]">
        <div className="mx-auto grid min-w-0 max-w-[1160px] items-start gap-12 lg:grid-cols-2 lg:gap-14">
          <div className="min-w-0">
            <Eyebrow live>Accredited Investors Only</Eyebrow>
            <h1 className="mb-5 text-[clamp(38px,4.2vw,54px)] font-bold leading-[0.98] tracking-[-0.03em]">Request <Accent>access.</Accent></h1>
            <p className="mb-7 text-base leading-[1.75] text-ink-body">Verified investors receive the complete SSP Capital Fund I overview: the 824-deal record, the 80-deal tape with settlement statements, the fund model with every assumption open, and management's own risk disclosures.</p>
            <div className="space-y-3.5 border-t border-ink-hairline pt-[22px] text-sm leading-[1.7] text-ink-body">
              <p>No auto-approval. We read every request.</p>
              <p>No obligation, and no deal access until we speak.</p>
              <p>We never publish investor names.</p>
            </div>
          </div>

          {sent ? (
            <div className="rounded-[var(--radius-card)] border border-ink-cardline bg-white p-8 shadow-[var(--shadow-card)] sm:p-11">
              <div className="mb-3.5 font-mono text-[10px] uppercase tracking-[0.12em] text-gain">Request received</div>
              <h2 className="mb-3 text-[28px] font-bold tracking-[-0.02em]">We'll be in touch tomorrow.</h2>
              <p className="mb-[22px] max-w-[520px] text-[15px] leading-[1.75] text-ink-body">Someone reads every request personally. Expect a reply within one business day to verify accreditation and talk through what kind of deal fits. Access to the portal follows that conversation.</p>
              <Link href="/track-record" data-testid="button-read-track-record" className="inline-flex min-h-11 items-center rounded-[var(--radius-pill)] border border-ink-hairline px-5 text-[13px] font-semibold">Read the track record while you wait →</Link>
            </div>
          ) : (
            <form onSubmit={submit} data-ph-no-capture className="ph-mask ph-no-capture grid min-w-0 gap-[18px] rounded-[var(--radius-card)] border border-ink-cardline bg-white p-5 shadow-[var(--shadow-card)] sm:grid-cols-2 sm:p-8">
              <label className="flex min-w-0 flex-col gap-1.5"><span className={labelClass}>Name</span><input required name="fullName" data-testid="input-q-name" placeholder="Full name" className={inputClass} /></label>
              <label className="flex min-w-0 flex-col gap-1.5"><span className={labelClass}>Email</span><input required type="email" name="email" data-testid="input-q-email" placeholder="you@example.com" className={inputClass} /></label>
              <label className="flex min-w-0 flex-col gap-1.5"><span className={labelClass}>Phone</span><input type="tel" name="phone" data-testid="input-q-phone" placeholder={FORM_OPTIONS.qualify.phonePlaceholder} className={inputClass} /></label>
              <label className="flex min-w-0 flex-col gap-1.5"><span className={labelClass}>Typical check size</span><select required name="capitalRange" data-testid="select-check-size" className={inputClass}><option value="">Select a range</option>{FORM_OPTIONS.qualify.checkSizes.map((option) => <option key={option}>{option}</option>)}</select></label>
              <label className="flex min-w-0 flex-col gap-1.5 sm:col-span-2"><span className={labelClass}>Accreditation basis</span><select required name="accreditationBasis" data-testid="select-accreditation" className={inputClass}><option value="">Select a basis</option>{FORM_OPTIONS.qualify.accreditation.map((option) => <option key={option}>{option}</option>)}</select></label>
              <label className="flex min-w-0 flex-col gap-1.5"><span className={labelClass}>Timeline</span><select required name="investmentTimeline" data-testid="select-timeline" className={inputClass}><option value="">Select a timeline</option>{FORM_OPTIONS.qualify.timelines.map((option) => <option key={option}>{option}</option>)}</select></label>
              <label className="flex min-w-0 flex-col gap-1.5"><span className={labelClass}>How did you hear about us?</span><input name="referral" data-testid="input-referral" placeholder="Referral, search, event" className={inputClass} /></label>
              <label className="flex min-w-0 flex-col gap-1.5 sm:col-span-2"><span className={labelClass}>Coupon preference</span><select required name="couponPreference" data-testid="select-coupon-preference" className={inputClass}><option value="">Select a coupon</option>{FORM_OPTIONS.qualify.couponPreferences.map((option) => <option key={option}>{option}</option>)}</select></label>
              <label className="flex min-w-0 flex-col gap-1.5"><span className={labelClass}>Funding source</span><select required name="fundingSource" data-testid="select-funding-source" className={inputClass}><option value="">Select a source</option>{FORM_OPTIONS.qualify.fundingSources.map((option) => <option key={option}>{option}</option>)}</select></label>
              <label className="flex min-w-0 flex-col gap-1.5"><span className={labelClass}>Existing SSP lender or JV partner?</span><select required name="existingPartner" data-testid="select-existing-partner" className={inputClass}><option value="">Select one</option>{FORM_OPTIONS.qualify.existingPartner.map((option) => <option key={option}>{option}</option>)}</select></label>
              <div className="flex flex-wrap items-center gap-[18px] sm:col-span-2">
                <button type="submit" disabled={submitting} data-testid="button-submit-qualify" className="min-h-12 rounded-[var(--radius-button)] bg-ink px-7 text-sm font-semibold text-white transition-colors hover:bg-brand-accent disabled:opacity-50">{submitting ? "Sending…" : "Request Access →"}</button>
                <span className="text-xs text-ink-caption">We respond within one business day.</span>
              </div>
              {/* TODO: counsel review */}
              <Disclaimer className="sm:col-span-2">{DISCLAIMERS.qualification}</Disclaimer>
              {error ? <p role="alert" className="text-sm text-brand-accent sm:col-span-2">{error}</p> : null}
            </form>
          )}
        </div>
      </section>
    </Layout>
  );
}
