import { Layout } from "@/components/Layout";
import { Accent, Disclaimer, Eyebrow, PhotoPlaceholder } from "@/components/ssp";
import { DISCLAIMERS, PAGE_COPY, PROJECTS } from "@/content";

export default function Development() {
  return (
    <Layout>
      <section className="px-5 pb-12 pt-12 lg:px-6 lg:pt-[72px]">
        <div className="ssp-container">
          <Eyebrow>Development Arm</Eyebrow>
          <div className="grid items-end gap-10 lg:grid-cols-2 lg:gap-14">
            <h1 className="ssp-h1">Four townhouse<br />projects in the <Accent>Smokies.</Accent></h1>
            <p className="text-base leading-[1.75] text-ink-body">{PAGE_COPY.development.lede}</p>
          </div>
        </div>
      </section>
      <section className="px-5 pb-[72px] lg:px-6">
        <img src="/assets/development-townhouses.jpg" alt="Townhouses under construction surrounded by trees" width={1800} height={1013} className="ssp-container block aspect-[21/9] w-full rounded-[var(--radius-panel)] border border-ink-cardline object-cover object-[center_65%]" />
      </section>
      <section id="projects" className="px-5 pb-[88px] lg:px-6">
        <div className="ssp-container">
          <div className="grid gap-[22px] md:grid-cols-2">
            {PROJECTS.map((project) => (
              <article key={project.name} className="overflow-hidden rounded-[var(--radius-card)] border border-ink-cardline bg-white shadow-[var(--shadow-card)]">
                {"image" in project ? (
                  <img src={project.image} alt={`${project.name} development`} loading="lazy" decoding="async" className={`aspect-video w-full object-cover ${project.name === "The Hollies" ? "object-[center_65%]" : "object-center"}`} />
                ) : (
                  <PhotoPlaceholder label={`${project.name} photo`} aspect="16/9" />
                )}
                <div className="p-6">
                  <div className="mb-2 flex items-center justify-between gap-4">
                    <h2 className="text-[19px] font-bold tracking-[-0.01em]">{project.name}</h2>
                    <span className="whitespace-nowrap rounded-[var(--radius-status)] bg-ink/6 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.07em] text-ink-body">{project.status}</span>
                  </div>
                  <p className="mb-3.5 font-mono text-[11px] tracking-[0.06em] text-ink-caption">{project.location}</p>
                  <p className="text-sm leading-[1.7] text-ink-body">{project.detail}</p>
                </div>
              </article>
            ))}
          </div>
          <Disclaimer className="mt-6 max-w-[760px]">{DISCLAIMERS.development}</Disclaimer>
        </div>
      </section>
    </Layout>
  );
}
