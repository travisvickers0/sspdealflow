import { Layout } from "@/components/Layout";
import { Accent, Disclaimer, Eyebrow } from "@/components/ssp";
import { CONTACT, DISCLAIMERS } from "@/content";

const sections = [
  {
    title: "Informational use only",
    body: "This website provides general information about Southern Specialty Properties, LLC, SSP Capital Fund I, LLC, and their activities. Site content may be updated, corrected, or removed at any time and should not be treated as legal, tax, accounting, or investment advice.",
  },
  {
    title: "No securities offer",
    body: "Nothing on this website is an offer to sell or a solicitation of an offer to buy any security. Any offering will be made only through definitive offering documents, only to investors verified as accredited, and only where permitted by law. Definitive offering documents control if they differ from this website.",
  },
  {
    title: "Performance and risk",
    body: "Historical results are unaudited unless expressly stated otherwise. Past performance does not guarantee future results. Real estate and securities investments involve risk, including possible loss of principal. Prospective investors must conduct their own diligence and consult their advisers.",
  },
  {
    title: "Authorized accounts",
    body: "You are responsible for maintaining the confidentiality of your account credentials and for activity conducted through your account. Do not attempt to access restricted information, interfere with the site, submit false information, or use the site unlawfully.",
  },
  {
    title: "Intellectual property",
    body: "Site text, graphics, branding, design, and other content are owned by or licensed to Southern Specialty Properties, LLC unless otherwise indicated. You may not reproduce, distribute, or commercially exploit site content without prior written permission.",
  },
  {
    title: "Availability and third parties",
    body: "We do not guarantee uninterrupted access or that every item of content will remain available. Links or services provided by third parties are governed by their own terms and practices, and we are not responsible for third-party content or availability.",
  },
  {
    title: "Changes",
    body: "We may revise these terms by posting an updated version and date on this page. Continued use of the site after an update constitutes acceptance of the revised terms.",
  },
] as const;

export default function Terms() {
  return (
    <Layout>
      <section className="px-5 pb-24 pt-12 lg:px-6 lg:pt-[72px]">
        <div className="mx-auto max-w-[900px]">
          <Eyebrow>Legal</Eyebrow>
          <h1 className="mb-5 text-[clamp(40px,4.6vw,58px)] font-bold leading-[0.96] tracking-[-0.03em]">Website <Accent>Terms.</Accent></h1>
          <p className="mb-12 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-caption">Last updated September 5, 2026</p>
          <div className="space-y-10">
            <p className="text-base leading-[1.8] text-ink-body">By accessing or using this website, you agree to these terms. If you do not agree, do not use the site.</p>
            {sections.map((section) => (
              <section key={section.title}>
                <h2 className="mb-3 text-xl font-bold tracking-[-0.02em] text-ink">{section.title}</h2>
                <p className="text-base leading-[1.8] text-ink-body">{section.body}</p>
              </section>
            ))}
            <section>
              <h2 className="mb-3 text-xl font-bold tracking-[-0.02em] text-ink">Contact</h2>
              <p className="text-base leading-[1.8] text-ink-body">Questions about these terms may be sent to <a className="font-semibold text-brand-accent underline underline-offset-4" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.</p>
            </section>
            <Disclaimer>{DISCLAIMERS.footer}</Disclaimer>
          </div>
        </div>
      </section>
    </Layout>
  );
}