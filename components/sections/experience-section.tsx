import { SectionHeading } from "@/components/section-heading";
import { experiencePillars } from "@/lib/site";

export function ExperienceSection() {
  return (
    <section id="experiencia" className="border-b border-slate-200/80 py-16 dark:border-slate-800/80 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experiência"
          title="Atuação multidisciplinar"
          description="Da implementação à governança de produto — sempre com foco em resultado e clareza para o time."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {experiencePillars.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-2xl border border-slate-200/80 bg-gradient-to-b from-white to-slate-50 p-6 shadow-card dark:border-slate-800 dark:from-slate-900 dark:to-slate-950"
            >
              <h3 className="text-lg font-semibold text-ink dark:text-white">{pillar.title}</h3>
              <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                {pillar.items.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-sky-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
