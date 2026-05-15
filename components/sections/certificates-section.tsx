"use client";

import { useState } from "react";
import Image from "next/image";
import { FileText } from "lucide-react";
import { HorizontalRail } from "@/components/horizontal-rail";
import { ImageFullscreenDialog } from "@/components/image-fullscreen-dialog";
import { SectionHeading } from "@/components/section-heading";
import { certificatePublicUrl, certificates, isCertificatePdf } from "@/lib/certificates";

const CARD_WIDTH = "w-[min(85vw,280px)] shrink-0 snap-start";

export function CertificatesSection() {
  const imageSlides = certificates
    .filter((c) => !isCertificatePdf(c.file))
    .map((c) => ({ src: certificatePublicUrl(c.file), alt: c.title }));

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="certificados" className="border-b border-slate-200/80 py-16 dark:border-slate-800/80 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Certificados"
          title="Formação e reconhecimentos"
          description="Cursos, programas e certificações — imagens e PDFs em uma faixa horizontal; deslize para o lado."
        />

        <div className="mt-10">
          <HorizontalRail aria-label="Lista horizontal de certificados">
            {certificates.map((cert) => {
              const href = certificatePublicUrl(cert.file);
              if (isCertificatePdf(cert.file)) {
                return (
                  <a
                    key={cert.file}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className={`group flex ${CARD_WIDTH} flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-gradient-to-br from-slate-50 to-white shadow-card transition hover:-translate-y-0.5 hover:shadow-card-hover dark:border-slate-800 dark:from-slate-900 dark:to-slate-950`}
                  >
                    <div className="relative flex aspect-[4/3] flex-col items-center justify-center gap-3 bg-slate-100/90 p-4 dark:bg-slate-800/80">
                      <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-violet-tech shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700">
                        <FileText className="h-7 w-7" aria-hidden />
                      </span>
                      <p className="line-clamp-3 text-center text-sm font-semibold text-ink dark:text-white">{cert.title}</p>
                    </div>
                    <div className="flex items-center justify-between gap-2 border-t border-slate-200/80 px-4 py-3 text-xs font-semibold text-violet-tech dark:border-slate-800 dark:text-violet-soft">
                      <span>PDF</span>
                      <span className="text-slate-500 group-hover:text-ink dark:text-slate-400 dark:group-hover:text-white">
                        Abrir →
                      </span>
                    </div>
                  </a>
                );
              }

              const imgIndex = imageSlides.findIndex((s) => s.src === href);
              return (
                <figure
                  key={cert.file}
                  className={`group overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-card transition hover:-translate-y-0.5 hover:shadow-card-hover dark:border-slate-800 dark:bg-slate-900/60 ${CARD_WIDTH}`}
                >
                  <button
                    type="button"
                    className="relative block w-full cursor-zoom-in text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-tech focus-visible:ring-offset-2 dark:focus-visible:ring-offset-surface-dark"
                    onClick={() => setOpenIndex(imgIndex)}
                    aria-haspopup="dialog"
                    aria-expanded={openIndex === imgIndex}
                    aria-label={`Ampliar certificado: ${cert.title}`}
                  >
                    <div className="relative aspect-[4/3] w-full bg-slate-100 dark:bg-slate-800">
                      <Image
                        src={href}
                        alt=""
                        aria-hidden
                        fill
                        loading="lazy"
                        sizes="280px"
                        className="object-contain p-2 transition duration-500 group-hover:scale-[1.02]"
                      />
                    </div>
                  </button>
                  <figcaption className="px-4 py-3 text-sm">
                    <span className="line-clamp-2 font-medium text-ink dark:text-white">{cert.title}</span>
                  </figcaption>
                </figure>
              );
            })}
          </HorizontalRail>
        </div>

        <p className="mt-4 text-center text-xs text-slate-500 dark:text-slate-400">
          Dica: use o scroll horizontal (mouse, trackpad ou dedo no celular).
        </p>

        <ImageFullscreenDialog
          items={imageSlides}
          openIndex={openIndex}
          onClose={() => setOpenIndex(null)}
          onIndexChange={setOpenIndex}
        />
      </div>
    </section>
  );
}
