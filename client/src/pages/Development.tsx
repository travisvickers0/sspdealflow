import { Layout } from "@/components/Layout";
import { AccentWord, PhotoSlot } from "@/components/marketing";
import { DEV_PROJECTS } from "@/content";
import { useEffect } from "react";

export default function Development() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Layout transparentNavDark>
      <div className="bg-[#f7f4ef] text-[#0d0c0b]">
        <section className="px-6 sm:px-10 lg:px-6 pt-[72px] pb-12">
          <div className="max-w-[1360px] mx-auto">
            <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#e8432d] mb-[18px]">
              Development Arm
            </p>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-end">
              <h1
                className="font-bold tracking-[-0.03em] leading-[0.94] m-0"
                style={{ fontSize: "clamp(44px,5vw,66px)" }}
              >
                Four townhouse
                <br />
                projects in the <AccentWord>Smokies.</AccentWord>
              </h1>
              <p className="text-[16px] leading-[1.75] text-[rgba(13,12,11,0.62)] m-0 text-pretty">
                Ground-up construction in Gatlinburg and Sevier County, Tennessee, built with a licensed general
                contractor and financed through institutional construction facilities. This is not an offering. It is on
                the site because it is what makes our renovation schedules credible.
              </p>
            </div>
          </div>
        </section>

        <section className="px-6 sm:px-10 lg:px-6 pb-[72px]">
          <div className="max-w-[1360px] mx-auto">
            <PhotoSlot
              aspect="21/9"
              label="Development photo — townhouse elevation"
              src={DEV_PROJECTS[0].photo}
              alt="Baskin Creek Townhomes — aerial view of the delivered townhouse community in Gatlinburg, TN"
              className="rounded-[24px]"
            />
          </div>
        </section>

        <section className="px-6 sm:px-10 lg:px-6 pb-[88px]">
          <div className="max-w-[1360px] mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-[22px]">
              {DEV_PROJECTS.map((project) => (
                <div
                  key={project.name}
                  className="bg-white border border-[rgba(13,12,11,0.06)] rounded-[20px] overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.04)]"
                >
                  <PhotoSlot
                    aspect="16/9"
                    label="Photo"
                    src={project.photo}
                    alt={`${project.name} — ${project.addr}`}
                    className="border-0 rounded-none"
                  />
                  <div className="p-6">
                    <div className="flex items-center justify-between gap-4 mb-2">
                      <div className="text-[19px] font-bold tracking-[-0.01em]">{project.name}</div>
                      <span className="text-[9px] font-bold tracking-[0.07em] uppercase px-2.5 py-[5px] rounded-[5px] bg-[rgba(13,12,11,0.06)] text-[rgba(13,12,11,0.5)] whitespace-nowrap">
                        {project.status}
                      </span>
                    </div>
                    <div className="font-mono text-[11px] tracking-[0.06em] text-[rgba(13,12,11,0.42)] mb-3.5">
                      {project.addr}
                    </div>
                    <p className="text-[14px] leading-[1.7] text-[rgba(13,12,11,0.62)] m-0 text-pretty">{project.detail}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-[12px] text-[rgba(13,12,11,0.42)] mt-6 mb-0 max-w-[760px] text-pretty">
              The development line is financed by SSP and its construction lenders. It is not open to joint-venture
              investment and nothing on this page is an offer of a security.
            </p>
          </div>
        </section>
      </div>
    </Layout>
  );
}
