import logoAsset from "@/assets/brand/vybora-logo.png.asset.json";
import markAsset from "@/assets/brand/vybora-mark.png.asset.json";
import { cn } from "@/lib/utils";

// The user's own logo artwork, cut out of its background; never redraw it.
export function LogoMark({ className }: { className?: string }) {
  return (
    <img
      src={markAsset.url}
      alt=""
      aria-hidden="true"
      width={575}
      height={407}
      className={cn("h-auto", className)}
    />
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <img
      src={logoAsset.url}
      alt="vybora"
      width={817}
      height={176}
      className={cn("h-8 w-auto", className)}
    />
  );
}
