import { useState } from "react";
import { Layout } from "@/components/Layout";
import { AccentWord, HairlinePill } from "@/components/marketing";
import { CAPITAL_FLOW, COMPARE_ROWS, FAQS } from "@/content";

export default function HowItWorks() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <Layout transparentNavDark creamShell>
      <div className="bg-[#f7f4ef] text-[#0d0c0b]">
        <section className="px-6 pt-[72px] pb-14">
          <div className="max-w-[1360px] mx-auto">
            <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#e8432d] mb-[18px]">
              The JV Structure
            </p>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-end">
              <h1
                className="font-bold tracking-[-0.03em] leading-[0.94] m-0"
                style={{ fontSize: "clamp(44px,5vw,66px)" }}
              >
                You fund one deal.
                <br />
                We do the <AccentWord>work.</AccentWord>
                <br />
                We split at sale.
              </h1>
              <p className="text-[16px] leading-[1.75] text-[rgba(13,12,11,0.62)] m-0 text-pretty">
                No pooled capital, no blind commitment, no fee drag. One accredited investor per property, or a small
                named group, with the numbers on the table before anything is signed.
              </p>
            </div>
          </div>
        </section>

        <section className="px-6 pb-[72px]">
          <div className="max-w-[1360px] mx-auto bg-[#0f0e0d] rounded-[24px] px-8 py-11 sm:px-10">
            <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#e8432d] mb-7">Capital flow</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-px bg-[#2a2724] border border-[#2a2724] rounded-[16px] overflow-hidden">
              {CAPITAL_FLOW.map((step) => (
                <div key={step.n} className="bg-[#0f0e0d] px-[18px] py-6">
                  <div className="font-mono text-[10px] tracking-[0.12em] text-[#e8432d] mb-4">{step.n}</div>
                  <div className="text-[15px] font-bold text-[#f0ebe3] mb-2">{step.title}</div>
                  <div className="text-[13px] leading-[1.65] text-[#a89e91] text-pretty">{step.body}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 pb-[72px]">
          <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 items-start border-t border-[rgba(13,12,11,0.10)] pt-11">
            <div>
              <h2
                className="font-bold tracking-[-0.025em] leading-[1.02] m-0 mb-[18px]"
                style={{ fontSize: "clamp(30px,3.2vw,42px)" }}
              >
                Against the alternatives
              </h2>
              <p className="text-[15px] leading-[1.75] text-[rgba(13,12,11,0.62)] m-0 text-pretty">
                The comparison that matters is not return. It is what you can see and when you get your money back.
              </p>
            </div>
            <div className="border border-[rgba(13,12,11,0.10)] rounded-[20px] overflow-x-auto bg-white">
              <div
                className="grid min-w-[560px] bg-[#ede9e1] border-b border-[rgba(13,12,11,0.10)]"
                style={{ gridTemplateColumns: "1.1fr 1fr 1fr 1fr" }}
              >
                <div className="px-[18px] py-3.5" />
                <div className="px-[18px] py-3.5 text-[9px] font-semibold tracking-[0.1em] uppercase text-[rgba(13,12,11,0.42)]">
                  Syndication
                </div>
                <div className="px-[18px] py-3.5 text-[9px] font-semibold tracking-[0.1em] uppercase text-[rgba(13,12,11,0.42)]">
                  Own rental
                </div>
                <div className="px-[18px] py-3.5 text-[9px] font-bold tracking-[0.1em] uppercase text-[#e8432d]">
                  SSP Deal Flow
                </div>
              </div>
              {COMPARE_ROWS.map((row) => (
                <div
                  key={row.label}
                  className="grid min-w-[560px] border-b border-[rgba(13,12,11,0.06)] last:border-b-0"
                  style={{ gridTemplateColumns: "1.1fr 1fr 1fr 1fr" }}
                >
                  <div className="px-[18px] py-[15px] text-[13px] font-semibold">{row.label}</div>
                  <div className="px-[18px] py-[15px] text-[13px] text-[rgba(13,12,11,0.62)]">{row.a}</div>
                  <div className="px-[18px] py-[15px] text-[13px] text-[rgba(13,12,11,0.62)]">{row.b}</div>
                  <div className="px-[18px] py-[15px] text-[13px] font-semibold text-[#0d0c0b] bg-[rgba(232,67,45,0.05)]">
                    {row.c}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 pb-[88px]">
          <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 items-start border-t border-[rgba(13,12,11,0.10)] pt-11">
            <div>
              <h2
                className="font-bold tracking-[-0.025em] leading-[1.02] m-0 mb-[18px]"
                style={{ fontSize: "clamp(30px,3.2vw,42px)" }}
              >
                Questions we get
              </h2>
              <p className="text-[15px] leading-[1.75] text-[rgba(13,12,11,0.62)] m-0 mb-6 text-pretty">
                If yours is not here, ask. We would rather answer it before a deal than during one.
              </p>
              <HairlinePill href="/contact" testId="button-contact-faq">
                Contact us →
              </HairlinePill>
            </div>
            <div className="border-t border-[rgba(13,12,11,0.10)]">
              {FAQS.map((faq, index) => {
                const open = openFaq === index;
                return (
                  <div key={faq.q} className="border-b border-[rgba(13,12,11,0.10)]">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? null : index)}
                      className="w-full flex items-center justify-between gap-5 py-5 text-left cursor-pointer bg-transparent border-0 p-0"
                    >
                      <span className="text-[16px] font-semibold text-pretty">{faq.q}</span>
                      <span className="font-mono text-[18px] text-[#e8432d] flex-shrink-0">{open ? "–" : "+"}</span>
                    </button>
                    {open ? (
                      <p className="text-[15px] leading-[1.75] text-[rgba(13,12,11,0.62)] m-0 mb-[22px] max-w-[660px] text-pretty">
                        {faq.a}
                      </p>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
