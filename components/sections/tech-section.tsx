import { SectionHeading } from "@/components/section-heading";
import { techGroups } from "@/lib/site";

export function TechSection() {
  return (
    <section id="tecnologias" className="border-b border-slate-200/80 py-16 dark:border-slate-800/80 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Tecnologias"
          title="Stack e práticas que sustentam entrega"
          description="Domínio técnico alinhado a produto — ferramentas a serviço da clareza e da performance."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {techGroups.map((group) => (
            <div
              key={group.label}
              className="rounded-2xl border border-slate-200/80 bg-white/80 p-6 shadow-card dark:border-slate-800 dark:bg-slate-900/60"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-violet-tech">{group.label}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-slate-200/90 bg-slate-50 px-3 py-1 text-xs font-medium text-ink dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  >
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
