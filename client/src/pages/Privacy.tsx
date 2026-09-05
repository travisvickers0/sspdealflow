import { Layout } from "@/components/Layout";
import { Accent, Disclaimer, Eyebrow } from "@/components/ssp";
import { CONTACT, DISCLAIMERS } from "@/content";

const sections = [
  {
    title: "Information we collect",
    body: "We collect information you submit through this site, including contact details, investor-qualification responses, account information, and property-submission details. We may also receive basic device, browser, usage, and authentication information when you visit or sign in.",
  },
  {
    title: "How we use information",
    body: "We use information to respond to inquiries, evaluate qualification requests and property submissions, provide authorized portal access, operate and improve the site, maintain security, and meet legal or regulatory obligations.",
  },
  {
    title: "How information is shared",
    body: "We may share information with service providers that support hosting, authentication, analytics, communications, and professional services. We may also disclose information when required by law or to protect the rights, safety, and integrity of the company, this site, or its users. We do not sell personal information.",
  },
  {
    title: "Cookies and analytics",
    body: "The site may use cookies and similar technologies for authentication, security, site functionality, and traffic measurement. Browser settings may allow you to limit cookies, although some features may not work correctly without them.",
  },
  {
    title: "Retention and security",
    body: "We retain information for as long as reasonably necessary for the purposes described here and apply reasonable administrative and technical safeguards. No internet transmission or storage system can be guaranteed to be completely secure.",
  },
  {
    title: "Your choices",
    body: `You may ask to review, correct, or delete information you submitted by contacting ${CONTACT.email}. We may retain records when required for legal, regulatory, security, or legitimate business purposes.`,
  },
] as const;

export default function Privacy() {
  return (
    <Layout>
      <section className="px-5 pb-24 pt-12 lg:px-6 lg:pt-[72px]">
        <div className="mx-auto max-w-[900px]">
          <Eyebrow>Legal</Eyebrow>
          <h1 className="mb-5 text-[clamp(40px,4.6vw,58px)] font-bold leading-[0.96] tracking-[-0.03em]">Privacy <Accent>Policy.</Accent></h1>
          <p className="mb-12 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-caption">Last updated September 5, 2026</p>
          <div className="space-y-10">
            <p className="text-base leading-[1.8] text-ink-body">This policy explains how Southern Specialty Properties, LLC and SSP Capital Fund I, LLC collect, use, and share information through this website.</p>
            {sections.map((section) => (
              <section key={section.title}>
                <h2 className="mb-3 text-xl font-bold tracking-[-0.02em] text-ink">{section.title}</h2>
                <p className="text-base leading-[1.8] text-ink-body">{section.body}</p>
              </section>
            ))}
            <section>
              <h2 className="mb-3 text-xl font-bold tracking-[-0.02em] text-ink">Contact</h2>
              <p className="text-base leading-[1.8] text-ink-body">Questions about this policy may be sent to <a className="font-semibold text-brand-accent underline underline-offset-4" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.</p>
            </section>
            <Disclaimer>{DISCLAIMERS.contact}</Disclaimer>
          </div>
        </div>
      </section>
    </Layout>
  );
}