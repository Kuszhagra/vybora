import { useId, type CSSProperties } from "react";

import { cn } from "@/lib/utils";

/** Flowing deep-green ribbons on black, echoing the brand artwork; they drift slowly all the time. */
export function WaveBackdrop({ className }: { className?: string }) {
  const id = useId();
  const a = `${id}a`;
  const b = `${id}b`;
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      className={cn("pointer-events-none absolute inset-0 -z-10 size-full text-brand", className)}
    >
      <defs>
        <linearGradient id={a} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="currentColor" stopOpacity="0" />
          <stop offset="0.65" stopColor="currentColor" stopOpacity="0.32" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0.6" />
        </linearGradient>
        <linearGradient id={b} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="currentColor" stopOpacity="0.5" />
          <stop offset="0.6" stopColor="currentColor" stopOpacity="0.14" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path className="wave-ribbon" style={{ "--n": 0 } as CSSProperties} fill={`url(#${b})`} d="M1080,0 C1230,210 1400,340 1600,430 L1600,0 Z" />
      <path className="wave-ribbon" style={{ "--n": 1 } as CSSProperties} fill={`url(#${a})`} d="M430,0 C600,260 900,510 1600,640 L1600,300 C1220,270 930,160 800,0 Z" />
      <path className="wave-ribbon" style={{ "--n": 2 } as CSSProperties} fill={`url(#${a})`} d="M0,260 C300,150 600,350 810,570 C1010,780 1300,860 1600,700 L1600,900 L0,900 Z" opacity="0.55" />
      <path className="wave-ribbon" style={{ "--n": 3 } as CSSProperties} fill={`url(#${b})`} d="M140,900 C90,600 150,300 300,0 L520,0 C380,300 380,650 540,900 Z" opacity="0.6" />
      <path className="wave-ribbon" style={{ "--n": 4 } as CSSProperties} fill={`url(#${a})`} d="M700,900 C900,650 1250,480 1600,380 L1600,900 Z" opacity="0.8" />
    </svg>
  );
}
