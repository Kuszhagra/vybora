import { useEffect, useId, useRef, type CSSProperties } from "react";

import { cn } from "@/lib/utils";

const RIBBONS = [
  { grad: "b", d: "M1080,0 C1230,210 1400,340 1600,430 L1600,0 Z" },
  { grad: "a", d: "M430,0 C600,260 900,510 1600,640 L1600,300 C1220,270 930,160 800,0 Z" },
  { grad: "a", d: "M0,260 C300,150 600,350 810,570 C1010,780 1300,860 1600,700 L1600,900 L0,900 Z", opacity: 0.55 },
  { grad: "b", d: "M140,900 C90,600 150,300 300,0 L520,0 C380,300 380,650 540,900 Z", opacity: 0.6 },
  { grad: "a", d: "M700,900 C900,650 1250,480 1600,380 L1600,900 Z", opacity: 0.8 },
] as const;

/**
 * Flowing deep-green ribbons on black, echoing the brand artwork; they drift all the time.
 * Each ribbon is its own picture so the browser can slide it without redrawing, and the
 * drift rests while the backdrop is off screen. On phones the ribbons drift together as one
 * sheet (`.wave-drift`), which is far lighter than five moving sheets.
 */
export function WaveBackdrop({ className }: { className?: string }) {
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        const last = entries[entries.length - 1];
        if (last) el.dataset["live"] = String(last.isIntersecting);
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn("wave-backdrop pointer-events-none absolute inset-0 -z-10 size-full overflow-hidden text-brand", className)}
    >
      <div className="wave-drift absolute inset-0">
      {RIBBONS.map((r, n) => {
        const gid = `${id}${n}`;
        return (
          <svg
            key={r.d}
            viewBox="0 0 1600 900"
            preserveAspectRatio="xMidYMid slice"
            className="wave-ribbon absolute inset-0 size-full"
            style={{ "--n": n } as CSSProperties}
          >
            <defs>
              {r.grad === "a" ? (
                <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="currentColor" stopOpacity="0" />
                  <stop offset="0.65" stopColor="currentColor" stopOpacity="0.32" />
                  <stop offset="1" stopColor="currentColor" stopOpacity="0.6" />
                </linearGradient>
              ) : (
                <linearGradient id={gid} x1="1" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="currentColor" stopOpacity="0.5" />
                  <stop offset="0.6" stopColor="currentColor" stopOpacity="0.14" />
                  <stop offset="1" stopColor="currentColor" stopOpacity="0" />
                </linearGradient>
              )}
            </defs>
            <path fill={`url(#${gid})`} d={r.d} {...("opacity" in r ? { opacity: r.opacity } : {})} />
          </svg>
        );
      })}
      </div>
    </div>
  );
}
