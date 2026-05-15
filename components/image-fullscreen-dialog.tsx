"use client";

import { useCallback, useEffect, useId } from "react";
import Image from "next/image";
import { X } from "lucide-react";

export type FullscreenImageItem = { src: string; alt: string };

type ImageFullscreenDialogProps = {
  items: readonly FullscreenImageItem[];
  openIndex: number | null;
  onClose: () => void;
  onIndexChange: (index: number) => void;
};

export function ImageFullscreenDialog({ items, openIndex, onClose, onIndexChange }: ImageFullscreenDialogProps) {
  const titleId = useId();
  const open = openIndex !== null;
  const active = open && openIndex !== null ? items[openIndex] : null;

  const close = useCallback(() => onClose(), [onClose]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight" && openIndex !== null) {
        onIndexChange((openIndex + 1) % items.length);
      }
      if (e.key === "ArrowLeft" && openIndex !== null) {
        onIndexChange((openIndex - 1 + items.length) % items.length);
      }
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, close, openIndex, items.length, onIndexChange]);

  if (!open || !active) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={close}
    >
      <button
        type="button"
        className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/25 transition hover:bg-white/20"
        onClick={close}
        aria-label="Fechar visualização"
      >
        <X className="h-6 w-6" />
      </button>

      <div
        className="relative flex max-h-[92vh] w-full max-w-6xl flex-col gap-3"
        onClick={(e) => e.stopPropagation()}
      >
        <p id={titleId} className="text-center text-sm font-medium text-white/90">
          {active.alt}
        </p>
        <div className="relative min-h-[50vh] flex-1 overflow-hidden rounded-2xl bg-black ring-1 ring-white/15">
          <Image
            src={active.src}
            alt={active.alt}
            fill
            className="object-contain p-2 sm:p-4"
            sizes="100vw"
            priority
          />
        </div>
        <p className="text-center text-xs text-white/60">
          Clique fora, no X ou Esc para fechar. Setas ← → para navegar.
        </p>
      </div>
    </div>
  );
}
