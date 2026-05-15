import { Layers } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { specialties } from "@/lib/site";

export function SpecialtiesSection() {
  return (
    <section id="especialidades" className="border-b border-slate-200/80 py-16 dark:border-slate-800/80 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Especialidades"
          title="Áreas onde gero impacto"
          description="Cartões enxutos, com foco em valor — sem transformar seções em manuais."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {specialties.map((s) => (
            <article
              key={s.title}
              className="group flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white/80 p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-card-hover dark:border-slate-800 dark:bg-slate-900/60"
            >
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-tech/15 to-sky-accent/15 text-violet-tech ring-1 ring-violet-tech/20 dark:from-violet-tech/25 dark:to-sky-accent/10">
                <Layers className="h-5 w-5" aria-hidden />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-ink dark:text-white">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{s.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
