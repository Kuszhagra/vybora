import { Fragment, useEffect, useRef, useState, type CSSProperties } from "react";

import { cn } from "@/lib/utils";

type RevealState = "idle" | "hidden" | "shown";

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Phones and tablets get the light version: nothing is recalculated while the page scrolls. Matches the phone block in styles.css. */
export const prefersLiteMotion = () => window.matchMedia("(pointer: coarse), (max-width: 47.999rem)").matches;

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

type ScrollJob = () => (() => void) | undefined;

const scrollJobs = new Set<ScrollJob>();
let scrollFrame = 0;

function flushScrollJobs() {
  scrollFrame = 0;
  // Every piece measures first and only then writes, so the page is laid out once per frame, not once per piece.
  const writes: (() => void)[] = [];
  for (const job of scrollJobs) {
    const write = job();
    if (write) writes.push(write);
  }
  for (const write of writes) write();
}

function requestScrollFrame() {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(flushScrollJobs);
}

/**
 * One shared scroll listener for every scroll-driven piece. A job reads what it needs and
 * returns a function that writes the result, or nothing when there is nothing to change.
 */
export function onScrollFrame(job: ScrollJob) {
  if (scrollJobs.size === 0) {
    window.addEventListener("scroll", requestScrollFrame, { passive: true });
    window.addEventListener("resize", requestScrollFrame);
  }
  scrollJobs.add(job);
  requestScrollFrame();
  return () => {
    scrollJobs.delete(job);
    if (scrollJobs.size > 0) return;
    window.removeEventListener("scroll", requestScrollFrame);
    window.removeEventListener("resize", requestScrollFrame);
    cancelAnimationFrame(scrollFrame);
    scrollFrame = 0;
  };
}

/** Runs a scroll job only while its element is on or near the screen, plus once whenever that changes. */
function onScrollFrameNear(el: Element, job: ScrollJob) {
  let near = true;
  let settle = true;
  const io = new IntersectionObserver(
    (entries) => {
      const last = entries[entries.length - 1];
      if (!last) return;
      near = last.isIntersecting;
      settle = true;
      requestScrollFrame();
    },
    { rootMargin: "25% 0px" },
  );
  io.observe(el);
  const stop = onScrollFrame(() => {
    if (!near && !settle) return undefined;
    settle = false;
    return job();
  });
  return () => {
    io.disconnect();
    stop();
  };
}

type ScrollMode = "through" | "pin" | "exit";

/**
 * Writes scroll progress (0 to 1) to --p on the element, plus data-step (0 to 10).
 * through: from entering the screen to leaving it. pin: while a tall track holds a sticky stage.
 * exit: while the element scrolls off the top. Skipped for reduced motion, so CSS fallbacks apply.
 * Phones do not follow the scroll: the piece gets data-seen (once, when it first comes into view) and
 * data-live (while it is in view), and styles.css plays its move once or lets it drift while visible.
 */
export function useScrollVar<T extends HTMLElement>(mode: ScrollMode = "through") {
  const ref = useRef<T>(null);
  const [active, setActive] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    if (prefersLiteMotion()) {
      el.dataset["seen"] = "false";
      const io = new IntersectionObserver(
        (entries) => {
          const entry = entries[entries.length - 1];
          if (!entry) return;
          el.dataset["live"] = String(entry.isIntersecting);
          if (entry.isIntersecting) el.dataset["seen"] = "true";
        },
        { rootMargin: "0px 0px -12% 0px" },
      );
      io.observe(el);
      return () => io.disconnect();
    }
    setActive(true);
    let last = "";
    return onScrollFrameNear(el, () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const raw =
        mode === "through"
          ? (vh - r.top) / (vh + r.height)
          : mode === "pin"
            ? -r.top / Math.max(1, r.height - vh)
            : -r.top / Math.max(1, r.height);
      const p = Math.min(1, Math.max(0, raw)).toFixed(4);
      if (p === last) return undefined;
      last = p;
      return () => {
        el.style.setProperty("--p", p);
        const step = String(Math.floor(Number(p) * 10));
        if (el.dataset["step"] !== step) el.dataset["step"] = step;
      };
    });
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
    if (prefersLiteMotion()) {
      // On phones the band slides by itself (styles.css) and rests while it is off screen.
      const io = new IntersectionObserver((entries) => {
        const seen = entries[entries.length - 1];
        if (seen) el.dataset["live"] = String(seen.isIntersecting);
      });
      io.observe(el);
      return () => io.disconnect();
    }
    let last = Number.NaN;
    return onScrollFrameNear(el, () => {
      const r = el.getBoundingClientRect();
      const shift = Math.round(-(window.innerHeight - r.top) * 0.4);
      if (shift === last) return undefined;
      last = shift;
      // Written straight onto the two rows: a variable on the band would restyle every word on each scroll step.
      return () => {
        const [row1, row2] = el.children;
        if (row1 instanceof HTMLElement) row1.style.transform = `translate3d(${shift}px, 0, 0)`;
        if (row2 instanceof HTMLElement) row2.style.transform = `translate3d(calc(-45% - ${shift}px), 0, 0)`;
      };
    });
  }, []);
  const loop = [0, 1, 2, 3].flatMap((round) => words.map((w, i) => ({ w, round, key: `${round}-${w}`, dim: i % 2 === 1 })));
  const row = (reverse: boolean) => (
    <div className={cn("scroll-band-track", reverse && "scroll-band-reverse")}>
      {loop.map((item) => (
        <span key={item.key} data-round={item.round} className="flex items-center gap-8 sm:gap-12">
          <span className={cn("heading-display text-5xl sm:text-7xl", item.dim !== reverse ? "text-outline" : "text-ivory")}>
            {item.w}
          </span>
          <span className="text-2xl text-brand-glow">/</span>
        </span>
      ))}
    </div>
  );
  return (
    <div ref={ref} aria-hidden="true" className="scroll-band space-y-3 overflow-hidden border-y border-border bg-brand-ink py-6 sm:py-8">
      {row(false)}
      {row(true)}
    </div>
  );
}
