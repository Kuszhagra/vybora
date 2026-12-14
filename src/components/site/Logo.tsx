import { cn } from "@/lib/utils";

const MARK =
  "M 0,2 L 113,201 L 123,214 L 138,227 L 157,237 L 176,242 L 196,243 L 221,238 L 243,227 L 260,212 L 275,190 L 355,54 L 402,53 L 426,55 L 413,80 L 364,162 L 310,256 L 294,278 L 274,297 L 250,309 L 235,312 L 215,312 L 200,309 L 207,318 L 219,327 L 229,332 L 244,337 L 266,340 L 281,339 L 294,336 L 312,328 L 325,319 L 346,297 L 419,174 L 516,5 L 516,3 L 503,1 L 329,1 L 324,3 L 224,174 L 211,188 L 200,193 L 184,193 L 170,187 L 156,172 L 89,54 L 158,53 L 191,109 L 221,59 L 189,4 L 186,2 L 106,0 Z";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 517 341" aria-hidden="true" className={cn("fill-current", className)}>
      <path d={MARK} />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 text-ivory", className)}>
      <LogoMark className="h-7 w-auto" />
      <span className="font-wordmark text-[1.7rem] leading-none font-extrabold tracking-tight">
        vybora
      </span>
    </span>
  );
}
