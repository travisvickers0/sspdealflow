import { Link } from "wouter";
import { Layout } from "@/components/Layout";
import { Accent, Disclaimer, Eyebrow } from "@/components/ssp";
import { CONTACT, DISCLAIMERS } from "@/content";
import { trackEvent } from "@/lib/analytics";

const audiences = [
  { title: "Investors", body: "Accreditation, open deals, and portal access.", href: "/qualify", cta: "Request Info →", primary: true },
  { title: "Agents & sellers", body: "Have a property. Cash, any condition, fifteen states.", href: "/submit-a-deal", cta: "Submit a Deal →", primary: false },
  { title: "Lenders & partners", body: "Deal-level records, volume, and loss experience on request.", href: "/track-record", cta: "Track Record →", primary: false },
] as const;

export default function Contact() {
  return (
    <Layout>
      <section className="px-5 pb-24 pt-12 lg:px-6 lg:pt-[72px]">
        <div className="mx-auto max-w-[1160px]">
          <Eyebrow>Contact</Eyebrow>
          <h1 className="mb-10 text-[clamp(40px,4.6vw,58px)] font-bold leading-[0.96] tracking-[-0.03em]">Talk to a <Accent>person.</Accent></h1>

          <div className="ssp-grid-light grid-cols-1 rounded-[var(--radius-card)] md:grid-cols-3">
            {audiences.map((audience) => (
              <div key={audience.title} className="bg-paper p-7">
                <h2 className="mb-4 text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-caption">{audience.title}</h2>
                <p className="mb-[18px] text-[15px] leading-[1.75] text-ink-body">{audience.body}</p>
                <Link href={audience.href} onClick={() => trackEvent("contact_path_selected", { audience: audience.title.toLowerCase(), destination: audience.href })} data-testid={`button-contact-${audience.title.toLowerCase().replaceAll(/[^a-z]+/g, "-")}`} className={`inline-flex min-h-11 items-center rounded-[var(--radius-button)] px-[22px] text-[13px] font-semibold ${audience.primary ? "bg-brand-accent text-white hover:brightness-110" : "border border-ink-hairline text-ink"}`}>{audience.cta}</Link>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-12 lg:grid-cols-2 lg:gap-14">
            <div>
              <h2 className="mb-3.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-caption">Office</h2>
              <p className="text-base leading-[1.8] text-ink-body">{CONTACT.company}<br />{CONTACT.city}</p>
              <div className="mt-4 flex flex-col items-start gap-3 sm:block">
                <a href={`mailto:${CONTACT.email}`} onClick={() => trackEvent("direct_contact_clicked", { channel: "email", location: "contact_page" })} data-testid="button-email-contact" className="inline-flex min-h-11 items-center rounded-[var(--radius-button)] border border-ink-hairline px-4 font-mono text-sm text-ink sm:min-h-0 sm:border-0 sm:p-0">{CONTACT.email}</a>
                <a href={`tel:${CONTACT.phoneHref}`} onClick={() => trackEvent("direct_contact_clicked", { channel: "phone", location: "contact_page" })} data-testid="button-phone-contact" className="inline-flex min-h-11 items-center rounded-[var(--radius-button)] border border-ink-hairline px-4 font-mono text-sm text-ink sm:ml-5 sm:min-h-0 sm:border-0 sm:p-0">{CONTACT.phone}</a>
              </div>
              <p className="mt-[18px] font-mono text-[10px] uppercase leading-[1.7] tracking-[0.1em] text-ink-caption">{CONTACT.address}</p>
            </div>
            <div>
              <h2 className="mb-3.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-caption">Legal</h2>
              {/* TODO: counsel review */}
              <Disclaimer className="text-sm leading-[1.8] text-ink-body">{DISCLAIMERS.contact}</Disclaimer>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
