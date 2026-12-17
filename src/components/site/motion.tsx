import { Fragment, useEffect, useRef, useState, type CSSProperties } from "react";

import { cn } from "@/lib/utils";

type RevealState = "idle" | "hidden" | "shown";

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Sections render visible; only ones below the fold hide after mount, then rise in on scroll. */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [state, setState] = useState<RevealState>("idle");
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
    setState("hidden");
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        setState("shown");
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, state };
}

type ScrollMode = "through" | "pin" | "exit";

/**
 * Writes scroll progress (0 to 1) to --p on the element, plus data-step (0 to 10).
 * through: from entering the screen to leaving it. pin: while a tall track holds a sticky stage.
 * exit: while the element scrolls off the top. Skipped for reduced motion, so CSS fallbacks apply.
 */
export function useScrollVar<T extends HTMLElement>(mode: ScrollMode = "through") {
  const ref = useRef<T>(null);
  const [active, setActive] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    setActive(true);
    let raf = 0;
    let last = "";
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const raw =
        mode === "through"
          ? (vh - r.top) / (vh + r.height)
          : mode === "pin"
            ? -r.top / Math.max(1, r.height - vh)
            : -r.top / Math.max(1, r.height);
      const p = Math.min(1, Math.max(0, raw)).toFixed(4);
      // Off screen the value sits at 0 or 1, so nothing is rewritten and nothing restyles.
      if (p === last) return;
      last = p;
      el.style.setProperty("--p", p);
      const step = String(Math.floor(Number(p) * 10));
      if (el.dataset["step"] !== step) el.dataset["step"] = step;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [mode]);
  return { ref, active };
}

/** Headline words slide up one after another from behind a mask. */
export function WordRise({
  text,
  className,
  start = 0,
}: {
  text: string;
  className?: string;
  start?: number;
}) {
  return (
    <>
      {text.split(" ").map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <span className="word-mask">
            <span className={cn("word-rise", className)} style={{ "--i": start + i } as CSSProperties}>
              {word}
            </span>
          </span>{" "}
        </Fragment>
      ))}
    </>
  );
}

/** Decorative band of big words that slides sideways as the page scrolls. */
export function ScrollBand({ words }: { words: readonly string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      // Only slide while the band is on screen; moving it unseen costs work on every scroll step.
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      el.style.setProperty("--shift", `${Math.round(-(window.innerHeight - r.top) * 0.4)}px`);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  const loop = [0, 1, 2, 3].flatMap((round) => words.map((w, i) => ({ w, key: `${round}-${w}`, dim: i % 2 === 1 })));
  const row = (reverse: boolean) => (
    <div className={cn("scroll-band-track", reverse && "scroll-band-reverse")}>
      {loop.map((item) => (
        <span key={item.key} className="flex items-center gap-8 sm:gap-12">
          <span className={cn("heading-display text-5xl sm:text-7xl", item.dim !== reverse ? "text-outline" : "text-ivory")}>
            {item.w}
          </span>
          <span className="text-2xl text-brand-glow">/</span>
        </span>
      ))}
    </div>
  );
  return (
    <div ref={ref} aria-hidden="true" className="space-y-3 overflow-hidden border-y border-border bg-brand-ink py-6 sm:py-8">
      {row(false)}
      {row(true)}
    </div>
  );
}
