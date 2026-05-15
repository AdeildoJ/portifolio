import { Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { links } from "@/lib/site";

const items = [
  { label: "WhatsApp", href: links.whatsapp, icon: MessageCircle },
  { label: "GitHub", href: links.github, icon: Github },
  { label: "LinkedIn", href: links.linkedin, icon: Linkedin },
  { label: "E-mail", href: links.email, icon: Mail },
] as const;

export function ContactSection() {
  return (
    <section id="contato" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contato"
          title="Vamos conversar com objetivo"
          description="Canais diretos para networking e oportunidades — sem formulários longos."
        />
        <div className="mx-auto mt-12 grid max-w-3xl gap-4 sm:grid-cols-2">
          {items.map(({ label, href, icon: Icon }) => {
            const isMail = href.startsWith("mailto:");
            return (
              <a
                key={label}
                href={href}
                target={isMail ? undefined : "_blank"}
                rel={isMail ? undefined : "noreferrer"}
                className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white/90 p-5 shadow-card transition hover:-translate-y-0.5 hover:border-violet-tech/40 hover:shadow-card-hover dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-violet-soft/40"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-violet-tech/15 to-sky-accent/15 text-violet-tech ring-1 ring-violet-tech/20">
                  <Icon className="h-6 w-6" aria-hidden />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-ink dark:text-white">{label}</span>
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
