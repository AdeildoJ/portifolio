import {
  Boxes,
  CalendarRange,
  Compass,
  LayoutTemplate,
  Palette,
  Search,
  Telescope,
} from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { processSteps } from "@/lib/site";

const icons = [Search, Compass, LayoutTemplate, Boxes, CalendarRange, Palette, Telescope];

export function ProcessSection() {
  return (
    <section id="processo" className="border-b border-slate-200/80 py-16 dark:border-slate-800/80 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Processo criativo"
          title="Como estruturo antes de construir"
          description="Transparência de método: pesquisa, organização e UX como alavancas de produto — não como buzzwords."
        />
        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((step, i) => {
            const Icon = icons[i % icons.length];
            return (
              <li
                key={step.title}
                className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white/90 p-5 shadow-card transition duration-300 hover:-translate-y-0.5 hover:shadow-card-hover dark:border-slate-800 dark:bg-slate-900/60"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white dark:bg-white dark:text-ink">
                    {i + 1}
                  </span>
                  <Icon className="h-5 w-5 text-violet-tech" aria-hidden />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-ink dark:text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{step.text}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
