import { FormEvent, useState } from "react";
import { Layout } from "@/components/Layout";
import { Accent, Eyebrow } from "@/components/ssp";
import { FORM_OPTIONS } from "@/content";
import { trackEvent } from "@/lib/analytics";

const inputClass = "min-h-[50px] w-full min-w-0 rounded-[var(--radius-button)] border border-ink-hairline bg-paper px-[15px] text-base text-ink outline-none transition-colors focus:border-brand-accent";
const labelClass = "text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-caption";

export default function SubmitDeal() {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    const form = new FormData(event.currentTarget);
    const values = Object.fromEntries(form.entries());
    try {
      const response = await fetch("/api/submit-deal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          contact: `${values.email} · ${values.phone}`,
          notes: `Beds: ${values.beds || "—"} · Baths: ${values.baths || "—"}\n${values.notes || ""}`,
        }),
      });
      if (!response.ok) throw new Error("Submission could not be sent.");
      trackEvent("property_submitted", { location: "submit_deal_form" });
      setSent(true);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Submission could not be sent.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout>
      <section className="px-5 pb-24 pt-12 lg:px-6 lg:pt-[72px]">
        <div className="mx-auto max-w-[1000px]">
          <Eyebrow>Agents · Wholesalers · Sellers</Eyebrow>
          <h1 className="mb-5 text-[clamp(40px,4.6vw,58px)] font-bold leading-[0.96] tracking-[-0.03em]">Bring us a <Accent>property.</Accent></h1>
          <p className="mb-10 max-w-[640px] text-base leading-[1.75] text-ink-body">We buy distressed single-family homes in any condition, cash, in fifteen states. Occupied, fire-damaged, deferred maintenance, title issues — send it. We underwrite same day and answer within one business day.</p>

          {sent ? (
            <div className="rounded-[var(--radius-card)] border border-ink-cardline bg-panel p-8 shadow-[var(--shadow-card)] sm:p-11">
              <div className="mb-3.5 font-mono text-[10px] uppercase tracking-[0.12em] text-gain">Received</div>
              <h2 className="mb-3 text-[28px] font-bold tracking-[-0.02em]">We have the property.</h2>
              <p className="max-w-[520px] text-[15px] leading-[1.75] text-ink-body">Acquisitions will underwrite it and come back to you within one business day with a number or a pass. Either way, you get an answer.</p>
            </div>
          ) : (
            <form onSubmit={submit} className="grid min-w-0 gap-[18px] rounded-[var(--radius-card)] border border-ink-cardline bg-panel p-5 shadow-[var(--shadow-card)] sm:grid-cols-2 sm:p-8">
              <label className="flex min-w-0 flex-col gap-1.5 sm:col-span-2"><span className={labelClass}>Property address</span><input required name="address" data-testid="input-address" placeholder={FORM_OPTIONS.submit.addressPlaceholder} className={inputClass} /></label>
              <label className="flex min-w-0 flex-col gap-1.5"><span className={labelClass}>Asking price</span><input required name="askingPrice" data-testid="input-price" placeholder={FORM_OPTIONS.submit.pricePlaceholder} className={inputClass} /></label>
              <label className="flex min-w-0 flex-col gap-1.5"><span className={labelClass}>Condition</span><select required name="condition" data-testid="select-condition" className={inputClass}><option value="">Select condition</option>{FORM_OPTIONS.submit.conditions.map((option) => <option key={option}>{option}</option>)}</select></label>
              <label className="flex min-w-0 flex-col gap-1.5"><span className={labelClass}>Beds</span><input name="beds" inputMode="numeric" data-testid="input-beds" placeholder={FORM_OPTIONS.submit.bedsPlaceholder} className={inputClass} /></label>
              <label className="flex min-w-0 flex-col gap-1.5"><span className={labelClass}>Baths</span><input name="baths" inputMode="decimal" data-testid="input-baths" placeholder={FORM_OPTIONS.submit.bathsPlaceholder} className={inputClass} /></label>
              <label className="flex flex-col gap-1.5"><span className={labelClass}>Your name</span><input required name="name" data-testid="input-name" placeholder="Full name" className={inputClass} /></label>
              <label className="flex flex-col gap-1.5"><span className={labelClass}>Email</span><input required type="email" name="email" data-testid="input-email" placeholder="you@example.com" className={inputClass} /></label>
              <label className="flex min-w-0 flex-col gap-1.5 sm:col-span-2"><span className={labelClass}>Phone</span><input required type="tel" name="phone" data-testid="input-phone" placeholder={FORM_OPTIONS.submit.phonePlaceholder} className={inputClass} /></label>
              <label className="flex flex-col gap-1.5 sm:col-span-2"><span className={labelClass}>Notes and photo links</span><textarea name="notes" data-testid="input-notes" rows={4} placeholder="Anything we should know. Paste a photo link or MLS number." className={`${inputClass} resize-y py-[15px]`} /></label>
              <div className="flex flex-wrap items-center gap-[18px] sm:col-span-2">
                <button type="submit" disabled={submitting} data-testid="button-submit-deal" className="min-h-12 rounded-[var(--radius-button)] bg-brand-accent px-7 text-sm font-semibold text-white transition-colors hover:bg-brand-accent disabled:opacity-50">{submitting ? "Sending…" : "Submit Property →"}</button>
                <span className="text-xs text-ink-caption">We respond within one business day.</span>
              </div>
              {error ? <p role="alert" className="text-sm text-brand-accent sm:col-span-2">{error}</p> : null}
            </form>
          )}
        </div>
      </section>
    </Layout>
  );
}
