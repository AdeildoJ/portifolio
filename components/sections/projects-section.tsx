import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { projects } from "@/lib/site";

export function ProjectsSection() {
  return (
    <section id="projetos" className="border-b border-slate-200/80 py-16 dark:border-slate-800/80 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Projetos"
          title="Soluções reais, pensadas de ponta a ponta"
          description="A seção mais importante do portfólio: organização, clareza de papéis e evidência de complexidade bem conduzida."
        />
        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.slug}
              id={`projeto-${project.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-card-hover dark:border-slate-800 dark:bg-slate-900/70"
            >
              <div className={`relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br ${project.accent}`}>
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={`Logotipo de ${project.name}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className={
                      project.coverFit === "contain"
                        ? "object-contain p-8 sm:p-10 transition duration-500 group-hover:scale-[1.02]"
                        : "object-cover opacity-95 transition duration-500 group-hover:scale-[1.02]"
                    }
                  />
                ) : null}
                <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink shadow-sm backdrop-blur dark:bg-slate-900/90 dark:text-white">
                  {project.status}
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-semibold text-ink dark:text-white">{project.name}</h3>
                <p className="mt-2 text-sm font-medium text-violet-tech">{project.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{project.summary}</p>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <details className="mt-4 group rounded-xl border border-slate-200/80 bg-slate-50/80 p-3 text-sm dark:border-slate-700 dark:bg-slate-800/50">
                  <summary className="cursor-pointer list-none font-semibold text-ink outline-none marker:content-none dark:text-white [&::-webkit-details-marker]:hidden">
                    Função exercida
                  </summary>
                  <ul className="mt-3 space-y-2 text-slate-600 dark:text-slate-300">
                    {project.roleBullets.map((b) => (
                      <li key={b} className="flex gap-2">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-sky-accent" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </details>

                <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Destaques
                </p>
                <ul className="mt-2 grid gap-1.5 text-sm text-slate-600 dark:text-slate-300">
                  {project.highlights.slice(0, 5).map((h) => (
                    <li key={h} className="flex gap-2">
                      <span className="text-sky-accent">•</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6">
                  {project.slug === "nutrisync" ? (
                    <a
                      href="#contato"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-ink transition hover:border-violet-tech/50 hover:shadow-card dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                    >
                      Falar sobre consultoria
                      <ArrowUpRight className="h-4 w-4" aria-hidden />
                    </a>
                  ) : (
                    <a
                      href={project.slug === "conectafe" ? "#galeria-conectafe" : "#galeria-elodex"}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-ink dark:hover:bg-slate-100"
                    >
                      Ver telas no portfólio
                      <ArrowUpRight className="h-4 w-4" aria-hidden />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
