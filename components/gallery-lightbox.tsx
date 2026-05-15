"use client";

import { useState } from "react";
import Image from "next/image";
import { HorizontalRail } from "@/components/horizontal-rail";
import { ImageFullscreenDialog } from "@/components/image-fullscreen-dialog";
import type { GalleryItem } from "@/lib/site";

type GalleryLightboxProps = {
  items: readonly GalleryItem[];
  railLabel: string;
};

const THUMB = "w-[min(85vw,280px)] shrink-0 snap-start";

export function GalleryLightbox({ items, railLabel }: GalleryLightboxProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      <HorizontalRail aria-label={railLabel}>
        {items.map((item, index) => (
          <figure
            key={item.src}
            className={`group overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-card transition duration-300 hover:-translate-y-0.5 hover:shadow-card-hover dark:border-slate-800 dark:bg-slate-900/60 ${THUMB}`}
          >
            <button
              type="button"
              className="relative block w-full cursor-zoom-in text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-tech focus-visible:ring-offset-2 dark:focus-visible:ring-offset-surface-dark"
              onClick={() => setOpenIndex(index)}
              aria-haspopup="dialog"
              aria-expanded={openIndex === index}
              aria-label={`Ampliar em tela cheia: ${item.alt}`}
            >
              <div className="relative w-full bg-slate-100 dark:bg-slate-800" style={{ aspectRatio: "10 / 16" }}>
                <Image
                  src={item.src}
                  alt=""
                  aria-hidden
                  fill
                  loading="lazy"
                  sizes="280px"
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                />
              </div>
            </button>
            <figcaption className="px-4 py-3 text-sm">
              <span className="line-clamp-2 font-medium text-ink dark:text-white">{item.alt}</span>
            </figcaption>
          </figure>
        ))}
      </HorizontalRail>

      <ImageFullscreenDialog
        items={items}
        openIndex={openIndex}
        onClose={() => setOpenIndex(null)}
        onIndexChange={setOpenIndex}
      />
    </>
  );
}
