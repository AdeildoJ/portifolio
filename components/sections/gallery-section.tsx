import { SectionHeading } from "@/components/section-heading";
import { GalleryLightbox } from "@/components/gallery-lightbox";
import { galleryConectafe, galleryElodex } from "@/lib/site";

export function GallerySection() {
  return (
    <section id="galeria" className="border-b border-slate-200/80 py-16 dark:border-slate-800/80 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Galeria"
          title="Telas por produto"
          description="ConectaFé+ e Elodex em blocos separados. Cada bloco é uma faixa horizontal: deslize para o lado. Toque ou clique para ver em tela cheia."
        />

        <div className="mt-14 space-y-16">
          <div id="galeria-conectafe">
            <div className="mb-6 flex flex-col gap-2 border-b border-slate-200/80 pb-4 dark:border-slate-800">
              <h3 className="text-xl font-semibold tracking-tight text-ink dark:text-white">ConectaFé+</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {galleryConectafe.length} telas — web e mobile.
              </p>
            </div>
            <GalleryLightbox items={galleryConectafe} railLabel="Telas do ConectaFé+ em rolagem horizontal" />
          </div>

          <div id="galeria-elodex">
            <div className="mb-6 flex flex-col gap-2 border-b border-slate-200/80 pb-4 dark:border-slate-800">
              <h3 className="text-xl font-semibold tracking-tight text-ink dark:text-white">Elodex</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {galleryElodex.length} telas — mobile e painel web.
              </p>
            </div>
            <GalleryLightbox items={galleryElodex} railLabel="Telas do Elodex em rolagem horizontal" />
          </div>
        </div>
      </div>
    </section>
  );
}
