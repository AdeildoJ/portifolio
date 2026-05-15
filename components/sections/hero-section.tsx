import Image from "next/image";
import { ArrowRight, Github } from "lucide-react";
import { links, person } from "@/lib/site";

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-radial dark:border-slate-800/80"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-subtle opacity-70 dark:opacity-40" />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8 lg:py-24">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-violet-tech">Portfólio profissional</p>
          <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tight text-ink dark:text-white sm:text-5xl">
            {person.name}
          </h1>
        
          <p className="mt-3 text-lg font-medium text-slate-700 dark:text-slate-200">{person.title}</p>
          <p className="mt-6 max-w-xl text-balance text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {person.tagline}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href="#projetos"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white shadow-card transition hover:-translate-y-0.5 hover:bg-slate-800 hover:shadow-card-hover dark:bg-white dark:text-ink dark:hover:bg-slate-100"
            >
              Ver projetos
              <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
            <a
              href="#contato"
              className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white/80 px-6 py-3 text-sm font-semibold text-ink shadow-sm backdrop-blur transition hover:border-violet-tech/40 hover:shadow-card dark:border-slate-700 dark:bg-slate-900/80 dark:text-white"
            >
              Contato
            </a>
            <a
              href={links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white/80 px-6 py-3 text-sm font-semibold text-ink shadow-sm backdrop-blur transition hover:border-violet-tech/40 hover:shadow-card dark:border-slate-700 dark:bg-slate-900/80 dark:text-white"
            >
              <Github className="h-4 w-4" aria-hidden />
              GitHub
            </a>
          </div>
        </div>

        <div className="relative mx-auto flex max-w-md justify-center lg:mx-0 lg:justify-end">
          <div className="relative aspect-square w-full max-w-sm">
            <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-violet-tech/30 via-sky-accent/20 to-transparent blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white p-3 shadow-card dark:border-slate-700 dark:bg-slate-900">
              <div className="relative aspect-square overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800">
                <Image
                  src="/foto-perfil-frontal.png"
                  alt={`Retrato profissional de ${person.name}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 80vw, 400px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
