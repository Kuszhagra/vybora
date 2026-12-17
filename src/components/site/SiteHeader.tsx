import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";

import { Logo } from "./Logo";

const NAV = [
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/impact", label: "Impact" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-3 z-50">
      <div className="container-site rounded-2xl border border-border bg-background/92 md:bg-background/70 md:backdrop-blur-xl">
        <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-6">
          <Link to="/" aria-label="VYBORA home" onClick={() => setOpen(false)}>
            <Logo />
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-8 text-sm md:flex">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="text-muted-foreground transition-colors hover:text-foreground"
                activeProps={{ className: "text-foreground underline decoration-brand-glow underline-offset-8" }}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link
              to="/contact"
              className="hidden items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-xs font-bold tracking-wide text-primary-foreground transition-transform hover:scale-[1.03] sm:inline-flex"
            >
              Let's Talk <ArrowUpRight className="size-3.5" />
            </Link>
            <button
              type="button"
              className="inline-flex size-10 items-center justify-center rounded-full border border-border text-foreground md:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
        <div className="mobile-menu md:hidden" data-open={open} inert={!open}>
          <div className="min-h-0 overflow-hidden">
          <nav id="mobile-navigation" aria-label="Mobile" className="flex flex-col gap-1 border-t border-border p-4">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-base text-foreground hover:bg-secondary"
              >
                {n.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-full bg-primary px-5 py-3 text-sm font-bold text-primary-foreground"
            >
              Let's Talk <ArrowUpRight className="size-4" />
            </Link>
          </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
