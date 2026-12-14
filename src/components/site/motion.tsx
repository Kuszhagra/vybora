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
      const seen = window.innerHeight - el.getBoundingClientRect().top;
      el.style.setProperty("--shift", `${Math.round(-seen * 0.4)}px`);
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
  return (
    <div ref={ref} aria-hidden="true" className="overflow-hidden border-y border-border bg-brand-ink py-6 sm:py-8">
      <div className="scroll-band-track">
        {loop.map((item) => (
          <span key={item.key} className="flex items-center gap-8 sm:gap-12">
            <span className={cn("heading-display text-4xl sm:text-6xl", item.dim ? "text-ivory/30" : "text-ivory")}>
              {item.w}
            </span>
            <span className="text-2xl text-brand-glow">/</span>
          </span>
        ))}
      </div>
    </div>
  );
}
