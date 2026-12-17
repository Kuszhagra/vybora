import Lenis from "lenis";
import { useEffect, useRef } from "react";

import { onScrollFrame, prefersLiteMotion } from "./motion";

/** Page-wide motion: eased wheel scrolling, the top progress line and the pointer glow on cards. */
export function usePageMotion(pathname: string) {
  const lenis = useRef<Lenis | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    if (!reduced && finePointer) lenis.current = new Lenis({ autoRaf: true, lerp: 0.11 });

    const line = document.querySelector<HTMLElement>(".scroll-progress");
    // Written straight onto the line: a page-wide variable would restyle every element on each scroll frame.
    // Phones hide the line (styles.css), so nothing is measured while they scroll.
    const stopProgress = prefersLiteMotion()
      ? () => {}
      : onScrollFrame(() => {
          const max = root.scrollHeight - window.innerHeight;
          const value = `scaleX(${max > 0 ? (window.scrollY / max).toFixed(4) : "0"})`;
          return line ? () => { line.style.transform = value; } : undefined;
        });
    const onPointer = (e: PointerEvent) => {
      if (!(e.target instanceof Element)) return;
      const card = e.target.closest<HTMLElement>(".motion-card, .spot");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    if (finePointer) document.addEventListener("pointermove", onPointer, { passive: true });
    return () => {
      stopProgress();
      document.removeEventListener("pointermove", onPointer);
      lenis.current?.destroy();
      lenis.current = null;
    };
  }, []);

  // After a page change, let the smooth scroller pick up the new page's height and position.
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      lenis.current?.resize();
      lenis.current?.scrollTo(window.scrollY, { immediate: true, force: true });
    });
    return () => cancelAnimationFrame(id);
  }, [pathname]);
}
