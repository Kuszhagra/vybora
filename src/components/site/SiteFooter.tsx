import { Link } from "@tanstack/react-router";
import { ArrowRight, Instagram, Mail, Phone } from "lucide-react";

import logoUrl from "@/assets/brand/vybora-logo.png";
import { CONTACT } from "@/lib/content";

import { Logo } from "./Logo";
import { WaveBackdrop } from "./WaveBackdrop";

export function SiteFooter() {
  return (
    <footer className="relative isolate mt-6 overflow-hidden border-t border-border">
      <WaveBackdrop className="opacity-60" />
      <div className="container-site py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <div>
            <Link to="/" aria-label="VYBORA home">
              <Logo />
            </Link>
            <p className="mt-5 text-xs font-semibold tracking-[0.14em] text-brand-glow uppercase">
              Creating moments.
              <br />
              Building experiences.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold">Navigate</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li><Link to="/about" className="hover:text-foreground">About</Link></li>
              <li><Link to="/services" className="hover:text-foreground">Services</Link></li>
              <li><Link to="/impact" className="hover:text-foreground">Impact</Link></li>
              <li><Link to="/contact" className="hover:text-foreground">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold">Connect</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li><Link to="/contact" search={{ interest: "Brand partnership" }} className="hover:text-foreground">Brand partnerships</Link></li>
              <li><Link to="/contact" search={{ interest: "Creator application" }} className="hover:text-foreground">Creator network</Link></li>
              <li><Link to="/contact" search={{ interest: "Campus representative" }} className="hover:text-foreground">Campus network</Link></li>
            </ul>
            <a
              href={CONTACT.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="VYBORA on Instagram"
              className="mt-5 inline-flex size-10 items-center justify-center rounded-full border border-border text-foreground hover:bg-secondary"
            >
              <Instagram className="size-4" />
            </a>
          </div>
          <div>
            <h3 className="text-sm font-semibold">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li>
                <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-2 hover:text-foreground">
                  <Mail className="size-4 text-brand-glow" /> {CONTACT.email}
                </a>
              </li>
              <li>
                <a href={CONTACT.phoneHref} className="inline-flex items-center gap-2 hover:text-foreground">
                  <Phone className="size-4 text-brand-glow" /> {CONTACT.phoneLabel}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground">
          <span>© 2026 VYBORA. All rights reserved.</span>
          <span className="tracking-[0.18em] uppercase">Campus × Creators × Brands</span>
          <Link to="/contact" className="inline-flex items-center gap-1.5 text-brand-glow hover:text-foreground">
            Start a Project <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </div>
      <img
        src={logoUrl}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        width={817}
        height={176}
        className="container-site -mb-[4%] h-auto opacity-25 mask-b-from-20% mask-b-to-95%"
      />
    </footer>
  );
}
