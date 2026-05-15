import type { ReactNode } from "react";

type HorizontalRailProps = {
  "aria-label": string;
  children: ReactNode;
};

/** Uma única linha com rolagem horizontal (trackpad, toque ou barra). */
export function HorizontalRail({ "aria-label": ariaLabel, children }: HorizontalRailProps) {
  return (
    <div
      role="region"
      aria-label={ariaLabel}
      className="flex max-w-full flex-nowrap gap-4 overflow-x-auto overflow-y-hidden scroll-smooth pb-3 pt-1 [-webkit-overflow-scrolling:touch] snap-x snap-mandatory [scrollbar-gutter:stable]"
    >
      {children}
    </div>
  );
}
