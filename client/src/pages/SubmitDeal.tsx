import { Layout } from "@/components/Layout";
import { AccentWord } from "@/components/marketing";
import { apiRequest } from "@/lib/queryClient";
import { FormEvent, useEffect, useState } from "react";

const fieldClass =
  "w-full min-w-0 bg-[#f7f4ef] border border-[rgba(13,12,11,0.10)] rounded-[12px] px-[15px] py-[13px] text-[14px] text-[#0d0c0b] outline-none focus:border-[rgba(13,12,11,0.25)]";
const labelClass =
  "text-[10px] font-semibold tracking-[0.1em] uppercase text-[rgba(13,12,11,0.42)]";

export default function SubmitDeal() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    address: "",
    county: "",
    askingPrice: "",
    condition: "Light cosmetic",
    occupancy: "Vacant",
    name: "",
    contact: "",
    notes: "",
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const set = (key: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    setError("");
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.address.trim() || !form.name.trim() || !form.contact.trim()) {
      setError("Address, name, and phone or email are required.");
      return;
    }
    setSubmitting(true);
    try {
      await apiRequest("POST", "/api/submit-deal", form);
      setSubmitted(true);
    } catch {
      setError("Something went wrong. Please try again in a moment.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout transparentNavDark>
      <div className="bg-[#f7f4ef] text-[#0d0c0b]">
        <section className="px-6 sm:px-10 lg:px-6 pt-[72px] pb-24">
          <div className="max-w-[1000px] mx-auto">
            <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#e8432d] mb-[18px]">
              Agents · Wholesalers · Sellers
            </p>
            <h1
              className="font-bold tracking-[-0.03em] leading-[0.96] m-0 mb-5"
              style={{ fontSize: "clamp(40px,4.6vw,58px)" }}
            >
              Bring us a <AccentWord>property.</AccentWord>
            </h1>
            <p className="text-[16px] leading-[1.75] text-[rgba(13,12,11,0.62)] m-0 mb-10 max-w-[640px] text-pretty">
              We buy distressed single-family homes in any condition, cash, in seventeen states. Occupied, fire-damaged,
              deferred maintenance, title issues — send it. We underwrite same day and answer within one business day.
            </p>

            {submitted ? (
              <div className="bg-white border border-[rgba(13,12,11,0.06)] rounded-[20px] p-11 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
                <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#16a34a] mb-3.5">Received</div>
                <h2 className="text-[28px] font-bold tracking-[-0.02em] m-0 mb-3">We have the property.</h2>
                <p className="text-[15px] leading-[1.75] text-[rgba(13,12,11,0.62)] m-0 max-w-[520px] text-pretty">
                  Acquisitions will underwrite it and come back to you within one business day with a number or a pass.
                  Either way, you get an answer.
                </p>
              </div>
            ) : (
              <form
                onSubmit={onSubmit}
                className="bg-white border border-[rgba(13,12,11,0.06)] rounded-[20px] p-8 shadow-[0_2px_8px_rgba(0,0,0,0.04)] grid grid-cols-1 md:grid-cols-2 gap-[18px]"
              >
                <div className="md:col-span-2 flex flex-col gap-[7px] min-w-0">
                  <label className={labelClass} htmlFor="input-address">
                    Property address
                  </label>
                  <input
                    id="input-address"
                    required
                    data-testid="input-address"
                    placeholder="1428 Sycamore Ave, Macon, GA 31204"
                    className={fieldClass}
                    value={form.address}
                    onChange={set("address")}
                  />
                </div>
                <div className="flex flex-col gap-[7px] min-w-0">
                  <label className={labelClass} htmlFor="input-county">
                    County
                  </label>
                  <input
                    id="input-county"
                    data-testid="input-county"
                    placeholder="Bibb"
                    className={fieldClass}
                    value={form.county}
                    onChange={set("county")}
                  />
                </div>
                <div className="flex flex-col gap-[7px] min-w-0">
                  <label className={labelClass} htmlFor="input-price">
                    Asking price
                  </label>
                  <input
                    id="input-price"
                    data-testid="input-price"
                    placeholder="$78,000"
                    className={fieldClass}
                    value={form.askingPrice}
                    onChange={set("askingPrice")}
                  />
                </div>
                <div className="flex flex-col gap-[7px] min-w-0">
                  <label className={labelClass} htmlFor="select-condition">
                    Condition
                  </label>
                  <select
                    id="select-condition"
                    data-testid="select-condition"
                    className={fieldClass}
                    value={form.condition}
                    onChange={set("condition")}
                  >
                    <option>Light cosmetic</option>
                    <option>Full renovation</option>
                    <option>Major structural</option>
                    <option>Unknown</option>
                  </select>
                </div>
                <div className="flex flex-col gap-[7px] min-w-0">
                  <label className={labelClass} htmlFor="select-occupancy">
                    Occupancy
                  </label>
                  <select
                    id="select-occupancy"
                    data-testid="select-occupancy"
                    className={fieldClass}
                    value={form.occupancy}
                    onChange={set("occupancy")}
                  >
                    <option>Vacant</option>
                    <option>Owner-occupied</option>
                    <option>Tenant-occupied</option>
                  </select>
                </div>
                <div className="flex flex-col gap-[7px] min-w-0">
                  <label className={labelClass} htmlFor="input-name">
                    Your name
                  </label>
                  <input
                    id="input-name"
                    required
                    data-testid="input-name"
                    placeholder="Full name"
                    className={fieldClass}
                    value={form.name}
                    onChange={set("name")}
                  />
                </div>
                <div className="flex flex-col gap-[7px] min-w-0">
                  <label className={labelClass} htmlFor="input-contact">
                    Phone or email
                  </label>
                  <input
                    id="input-contact"
                    required
                    data-testid="input-contact"
                    placeholder="you@example.com"
                    className={fieldClass}
                    value={form.contact}
                    onChange={set("contact")}
                  />
                </div>
                <div className="md:col-span-2 flex flex-col gap-[7px] min-w-0">
                  <label className={labelClass} htmlFor="input-notes">
                    Notes and photo links
                  </label>
                  <textarea
                    id="input-notes"
                    data-testid="input-notes"
                    rows={3}
                    placeholder="Anything we should know. Paste a photo link or MLS number."
                    className={`${fieldClass} resize-y`}
                    value={form.notes}
                    onChange={set("notes")}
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
                    data-testid="button-submit-deal"
                    disabled={submitting}
                    className="bg-[#0d0c0b] hover:bg-[#e8432d] text-white font-semibold text-[14px] px-7 py-3.5 rounded-[12px] cursor-pointer transition-colors disabled:opacity-60"
                  >
                    {submitting ? "Sending…" : "Submit Property →"}
                  </button>
                  <span className="text-[12px] text-[rgba(13,12,11,0.42)]">We respond within one business day.</span>
                </div>
              </form>
            )}
          </div>
        </section>
      </div>
    </Layout>
  );
}
