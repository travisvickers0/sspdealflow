import { Layout } from "@/components/Layout";
import { AccentWord, HairlinePill, PhotoSlot, SectionLabel } from "@/components/marketing";
import { ABOUT_SECTIONS, DONT_DO, LEADERSHIP, STATES, TRACK_RECORD_AS_OF, STATS } from "@/content";
import { useLocation } from "wouter";
import { useEffect } from "react";

export default function About() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Layout transparentNavDark>
      <div className="bg-[#f7f4ef] text-[#0d0c0b]">
        <section className="px-6 sm:px-10 lg:px-6 pt-20 pb-14">
          <div className="max-w-[1360px] mx-auto">
            <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#e8432d] mb-5">
              Southern Specialty Properties
            </p>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-end">
              <h1
                className="font-bold tracking-[-0.03em] leading-[0.92] m-0"
                style={{ fontSize: "clamp(48px,5.4vw,72px)" }}
              >
                We buy houses the
                <br />
                hard way and show
                <br />
                our <AccentWord>arithmetic.</AccentWord>
              </h1>
              <p className="text-[16px] leading-[1.75] text-[rgba(13,12,11,0.62)] m-0 text-pretty">
                An operating company, not a fund. Seven years of foreclosure acquisitions, seventeen states, one balance
                sheet, and a joint-venture structure that pays partners at closing rather than on a fund horizon.
              </p>
            </div>
          </div>
        </section>

        <section className="px-6 sm:px-10 lg:px-6 pb-[72px]">
          <div className="max-w-[1360px] mx-auto">
            <PhotoSlot aspect="21/9" label="Company photo — renovated exterior" className="rounded-[24px]" />
          </div>
        </section>

        {ABOUT_SECTIONS.map((section) => (
          <section key={section.n} className="px-6 sm:px-10 lg:px-6 pb-[72px]">
            <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-[0.3fr_0.7fr] gap-14 items-start border-t border-[rgba(13,12,11,0.10)] pt-11">
              <SectionLabel index={section.n} label={section.label} />
              <div className="max-w-[680px]">
                <h2
                  className="font-bold tracking-[-0.025em] leading-[1.05] m-0 mb-[22px]"
                  style={{ fontSize: "clamp(28px,3vw,40px)" }}
                >
                  {section.title}
                </h2>
                <div className="flex flex-col gap-[18px]">
                  {section.paras.map((para) => (
                    <p key={para} className="text-[16px] leading-[1.75] text-[rgba(13,12,11,0.62)] m-0 text-pretty">
                      {para}
                    </p>
                  ))}
                </div>
                {"quote" in section && section.quote ? (
                  <p
                    className="text-[26px] leading-[1.35] text-[#0d0c0b] mt-8 mb-0 pl-6 border-l-2 border-[#e8432d] text-pretty"
                    style={{ fontFamily: "'Instrument Serif',Georgia,serif", fontStyle: "italic" }}
                  >
                    {section.quote}
                  </p>
                ) : null}
              </div>
            </div>
          </section>
        ))}

        <section className="px-6 sm:px-10 lg:px-6 pb-[72px]">
          <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-[0.3fr_0.7fr] gap-14 items-start border-t border-[rgba(13,12,11,0.10)] pt-11">
            <SectionLabel index="06" label="Leadership" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {LEADERSHIP.map((member) => (
                <div
                  key={member.name}
                  className="bg-white border border-[rgba(13,12,11,0.06)] rounded-[20px] overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.04)]"
                >
                  <PhotoSlot aspect="1/1" label={member.name} className="border-0 rounded-none" />
                  <div className="p-[18px]">
                    <div className="text-[15px] font-bold mb-[3px]">{member.name}</div>
                    <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#e8432d] mb-3">
                      {member.role}
                    </div>
                    <div className="text-[13px] leading-[1.7] text-[rgba(13,12,11,0.62)] text-pretty">{member.body}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 sm:px-10 lg:px-6 pb-[72px]">
          <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-[0.3fr_0.7fr] gap-14 items-start border-t border-[rgba(13,12,11,0.10)] pt-11">
            <SectionLabel index="07" label="Where we operate" />
            <div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-px bg-[rgba(13,12,11,0.10)] border border-[rgba(13,12,11,0.10)] rounded-[16px] overflow-hidden">
                {STATES.map((state) => (
                  <div key={state.code} className="bg-[#f7f4ef] px-3.5 py-[18px]">
                    <div className="font-mono text-[18px] font-medium tracking-[-0.01em] mb-[5px]">{state.code}</div>
                    <div className="text-[10px] font-semibold tracking-[0.06em] uppercase text-[rgba(13,12,11,0.35)]">
                      {state.name}
                    </div>
                  </div>
                ))}
              </div>
              <p className="font-mono text-[10px] tracking-[0.1em] uppercase text-[rgba(13,12,11,0.42)] mt-3.5 mb-0">
                {STATS.states} states · Updated {TRACK_RECORD_AS_OF}
              </p>
            </div>
          </div>
        </section>

        <section className="px-6 sm:px-10 lg:px-6 pb-20">
          <div className="max-w-[1360px] mx-auto bg-[#0f0e0d] rounded-[24px] px-8 py-[52px] sm:px-12 grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#e8432d] mb-4">
                What we don&apos;t do
              </p>
              <h2
                className="font-bold tracking-[-0.025em] leading-[1.05] text-[#f0ebe3] m-0"
                style={{ fontSize: "clamp(28px,3vw,40px)" }}
              >
                The list matters as much as the other one.
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#2a2724] border border-[#2a2724] rounded-[16px] overflow-hidden">
              {DONT_DO.map((item) => (
                <div key={item} className="bg-[#0f0e0d] px-5 py-[22px] text-[14px] leading-[1.65] text-[#a89e91] text-pretty">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 sm:px-10 lg:px-6 pb-24">
          <div className="max-w-[820px] mx-auto text-center">
            <h2
              className="font-bold tracking-[-0.03em] leading-none m-0 mb-5"
              style={{ fontSize: "clamp(34px,4vw,50px)" }}
            >
              Start with the <AccentWord>record.</AccentWord>
            </h2>
            <p className="text-[16px] leading-[1.75] text-[rgba(13,12,11,0.62)] m-0 mb-7 text-pretty">
              Seventy-nine closed deals, including the seven that lost money, with purchase price, all-in cost, sale
              price, and days held on every one.
            </p>
            <div className="flex gap-3 justify-center flex-wrap">
              <button
                type="button"
                onClick={() => setLocation("/track-record")}
                data-testid="button-track-record"
                className="bg-[#0d0c0b] hover:bg-[#e8432d] text-white font-semibold text-[14px] px-7 py-3.5 rounded-[12px] cursor-pointer transition-colors"
              >
                View Track Record →
              </button>
              <HairlinePill href="/qualify" testId="button-request-access-about">
                Request Access
              </HairlinePill>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
