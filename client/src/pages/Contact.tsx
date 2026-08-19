import { Layout } from "@/components/Layout";
import { AccentWord } from "@/components/marketing";
import { useLocation } from "wouter";

export default function Contact() {
  const [, setLocation] = useLocation();

  return (
    <Layout transparentNavDark creamShell>
      <div className="bg-[#f7f4ef] text-[#0d0c0b]">
        <section className="px-6 pt-[72px] pb-24">
          <div className="max-w-[1160px] mx-auto">
            <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#e8432d] mb-[18px]">Contact</p>
            <h1
              className="font-bold tracking-[-0.03em] leading-[0.96] m-0 mb-10"
              style={{ fontSize: "clamp(40px,4.6vw,58px)" }}
            >
              Talk to a <AccentWord>person.</AccentWord>
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[rgba(13,12,11,0.10)] border border-[rgba(13,12,11,0.10)] rounded-[20px] overflow-hidden">
              <div className="bg-[#f7f4ef] px-7 py-8">
                <div className="text-[10px] font-semibold tracking-[0.1em] uppercase text-[rgba(13,12,11,0.42)] mb-4">
                  Investors
                </div>
                <p className="text-[15px] leading-[1.75] text-[rgba(13,12,11,0.62)] m-0 mb-[18px] text-pretty">
                  Accreditation, open deals, and portal access.
                </p>
                <button
                  type="button"
                  onClick={() => setLocation("/qualify")}
                  data-testid="button-contact-investors"
                  className="bg-[#0d0c0b] hover:bg-[#e8432d] text-white font-semibold text-[13px] px-[22px] py-3 rounded-[12px] cursor-pointer transition-colors"
                >
                  Request Access →
                </button>
              </div>
              <div className="bg-[#f7f4ef] px-7 py-8">
                <div className="text-[10px] font-semibold tracking-[0.1em] uppercase text-[rgba(13,12,11,0.42)] mb-4">
                  Agents & sellers
                </div>
                <p className="text-[15px] leading-[1.75] text-[rgba(13,12,11,0.62)] m-0 mb-[18px] text-pretty">
                  Have a property. Cash, any condition, seventeen states.
                </p>
                <button
                  type="button"
                  onClick={() => setLocation("/submit-a-deal")}
                  data-testid="button-contact-agents"
                  className="bg-transparent text-[#0d0c0b] font-semibold text-[13px] px-[22px] py-3 rounded-[12px] border border-[rgba(13,12,11,0.12)] cursor-pointer hover:bg-[#0d0c0b] hover:text-white transition-all"
                >
                  Submit a Deal →
                </button>
              </div>
              <div className="bg-[#f7f4ef] px-7 py-8">
                <div className="text-[10px] font-semibold tracking-[0.1em] uppercase text-[rgba(13,12,11,0.42)] mb-4">
                  Lenders & partners
                </div>
                <p className="text-[15px] leading-[1.75] text-[rgba(13,12,11,0.62)] m-0 mb-[18px] text-pretty">
                  Deal-level records, volume, and loss experience on request.
                </p>
                <button
                  type="button"
                  onClick={() => setLocation("/track-record")}
                  data-testid="button-contact-lenders"
                  className="bg-transparent text-[#0d0c0b] font-semibold text-[13px] px-[22px] py-3 rounded-[12px] border border-[rgba(13,12,11,0.12)] cursor-pointer hover:bg-[#0d0c0b] hover:text-white transition-all"
                >
                  Track Record →
                </button>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-14">
              <div>
                <div className="text-[10px] font-semibold tracking-[0.1em] uppercase text-[rgba(13,12,11,0.42)] mb-3.5">
                  Office
                </div>
                <p className="text-[16px] leading-[1.8] text-[rgba(13,12,11,0.62)] m-0 text-pretty">
                  Southern Specialty Properties, LLC
                  <br />
                  Georgia
                  <br />
                  <span className="font-mono text-[14px]">hello@sspdealflow.com</span>
                </p>
                <p className="font-mono text-[10px] tracking-[0.1em] uppercase text-[rgba(13,12,11,0.42)] mt-[18px] mb-0">
                  TODO: confirm mailing address and phone before publish
                </p>
              </div>
              <div>
                <div className="text-[10px] font-semibold tracking-[0.1em] uppercase text-[rgba(13,12,11,0.42)] mb-3.5">
                  Legal
                </div>
                <p className="text-[14px] leading-[1.8] text-[rgba(13,12,11,0.62)] m-0 text-pretty">
                  Southern Specialty Properties, LLC is a Georgia limited liability company. Nothing on this site is an
                  offer to sell or a solicitation of an offer to buy any security. Investment opportunities are available
                  to verified accredited investors only. Past results are not indicative of future performance. Real
                  estate investment involves risk, including loss of principal.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
