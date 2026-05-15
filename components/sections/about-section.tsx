import { SectionHeading } from "@/components/section-heading";
import { person } from "@/lib/site";

export function AboutSection() {
  return (
    <section id="sobre" className="border-b border-slate-200/80 py-16 dark:border-slate-800/80 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Sobre mim"
          title="Visão, propósito e maturidade de produto"
          description="Combino técnica com organização para transformar ideias em soluções digitais completas — do entendimento do problema à experiência final."
        />
        <div className="mx-auto mt-12 grid max-w-4xl gap-6 text-left text-base leading-relaxed text-slate-600 dark:text-slate-300">
          <p>
          Sou <strong className="font-semibold text-ink dark:text-white">{person.name}</strong>, desenvolvedor focado na criação de sistemas web e mobile com visão estratégica de produto, experiência do usuário e estruturação de soluções digitais. Minha atuação combina desenvolvimento, design de interfaces, organização de processos e construção de plataformas pensadas para resolver problemas reais de forma clara, moderna e funcional.

Tenho experiência na criação e estruturação de produtos digitais voltados para diferentes áreas, incluindo aplicações mobile, sistemas administrativos e plataformas interativas. Meu foco está em desenvolver soluções organizadas, escaláveis e intuitivas, sempre priorizando usabilidade, performance e consistência visual.

Acredito que tecnologia não deve apenas funcionar, mas também proporcionar experiências simples, acessíveis e bem planejadas para quem utiliza o sistema no dia a dia.
          </p>
          <p>
            Trabalho com produtos que exigem regras de negócio bem definidas, integrações e comunicação entre times.
            Valorizo documentação, processos enxutos e decisões orientadas por evidências — sem excesso de ruído visual
            ou técnico.
          </p>
          <ul className="grid gap-3 sm:grid-cols-2">
            {[
              "Visão de produto e priorização",
              "UX orientada a fluxos reais",
              "Arquitetura e módulos coerentes",
              "Processos e documentação",
              "Soluções ponta a ponta",
              "Colaboração multidisciplinar",
            ].map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 rounded-2xl border border-slate-200/80 bg-white/60 px-4 py-3 text-sm font-medium text-ink shadow-sm dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-100"
              >
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-accent" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
