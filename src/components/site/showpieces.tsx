import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useRef, type CSSProperties, type PointerEvent } from "react";

import { GALLERY, HERO_RING_TEXT, IMAGES } from "@/lib/content";

import { LogoMark } from "./Logo";
import { useScrollVar, WordRise } from "./motion";
import { Panel, SectionHead } from "./sections";
import { WaveBackdrop } from "./WaveBackdrop";

const vars = (v: Record<string, string | number>) => v as CSSProperties;

/** The logo mark in a still setting: soft glow, glass disc, fine rings and a ring of words. Nothing here moves. */
function MarkSeal() {
  return (
    <div className="mark-seal relative mx-auto aspect-square w-64 sm:w-80 lg:w-full lg:max-w-md">
      <div className="mark-seal-glow" aria-hidden="true" />
      <div className="mark-seal-disc" aria-hidden="true" />
      <svg viewBox="0 0 200 200" aria-hidden="true" className="absolute inset-0 size-full">
        <defs>
          <path id="seal-circle" d="M100,100 m-88,0 a88,88 0 1,1 176,0 a88,88 0 1,1 -176,0" />
        </defs>
        <circle cx="100" cy="100" r="97" className="fill-none stroke-ivory/15" strokeWidth="0.4" />
        <circle cx="100" cy="100" r="79" className="fill-none stroke-ivory/20" strokeWidth="0.4" strokeDasharray="1 3" />
        <text className="fill-ivory/60 text-[6.4px] font-semibold tracking-[0.3em] uppercase">
          <textPath href="#seal-circle" textLength="548">{HERO_RING_TEXT}</textPath>
        </text>
        <circle cx="100" cy="3" r="1.6" className="fill-brand-glow" />
        <circle cx="100" cy="197" r="1.6" className="fill-brand-glow" />
      </svg>
      <LogoMark className="absolute inset-0 m-auto w-[50%] drop-shadow-2xl" />
    </div>
  );
}

/** Opening screen: headline and buttons beside the still logo mark, over the drifting ribbons. */
export function HeroScene() {
  return (
    <section className="relative isolate flex min-h-screen items-center overflow-hidden pt-28 pb-16">
      <WaveBackdrop />
      <div className="container-site grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="relative z-10">
          <p className="eyebrow rise-in">Campus activation × Influencer marketing</p>
          <h1 className="heading-display mt-6 text-4xl sm:text-6xl lg:text-7xl">
            <WordRise text="We connect brands with the" />
            <WordRise text="culture" className="text-gradient-brand" start={5} />
            <WordRise text="that moves the next generation." start={6} />
          </h1>
          <div className="rise-in mt-10 flex flex-wrap gap-3" style={vars({ "--i": 12 })}>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-xs font-bold tracking-wide text-primary-foreground uppercase hover:scale-[1.03]"
            >
              Let's build a campaign <ArrowUpRight className="size-4" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-full border border-ivory/40 px-6 py-3.5 text-xs font-bold tracking-wide uppercase hover:bg-ivory/10"
            >
              Explore what we do <ArrowDown className="size-4" />
            </Link>
          </div>
          <p className="rise-in mt-12 text-[0.65rem] tracking-[0.2em] text-muted-foreground uppercase" style={vars({ "--i": 15 })}>
            Real people. Real communities. Real influence.
          </p>
        </div>
        <MarkSeal />
      </div>
    </section>
  );
}

/** A picture that grows from a small card to the full width as it scrolls into view. */
export function ScaleMedia() {
  const { ref } = useScrollVar<HTMLElement>("through");
  return (
    <section ref={ref} className="container-site scale-media">
      <div className="scale-media-frame relative isolate aspect-[4/5] overflow-hidden rounded-3xl sm:aspect-[16/9]">
        <img
          src={IMAGES.about}
          alt="VYBORA team creating an event production behind the scenes"
          loading="lazy"
          width={1200}
          height={1500}
          className="scale-media-img absolute inset-0 -z-10 size-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-background via-background/40 to-transparent" />
        <div className="flex size-full flex-col justify-end p-6 sm:p-12">
          <p className="eyebrow sec-num">About VYBORA</p>
          <h2 className="heading-display mt-4 max-w-3xl text-3xl sm:text-5xl md:text-6xl">
            We understand youth culture.{" "}
            <span className="text-gradient-brand">We build experiences around it.</span>
          </h2>
        </div>
      </div>
    </section>
  );
}

const STEP = 360 / GALLERY.length;

/** Photos set on a turning ring: drag it, use the arrows, or just scroll past. */
export function GalleryRing() {
  const { ref } = useScrollVar<HTMLDivElement>("through");
  const rot = useRef(0);
  const drag = useRef<{ x: number; start: number } | null>(null);

  const apply = (smooth: boolean) => {
    const el = ref.current;
    if (!el) return;
    el.dataset["smooth"] = String(smooth);
    el.style.setProperty("--rot", `${rot.current}deg`);
  };
  const turn = (dir: number) => {
    rot.current = Math.round(rot.current / STEP) * STEP + dir * STEP;
    apply(true);
  };
  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    drag.current = { x: e.clientX, start: rot.current };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    rot.current = drag.current.start + (e.clientX - drag.current.x) * 0.3;
    apply(false);
  };
  const onUp = () => {
    drag.current = null;
  };

  return (
    <Panel className="bg-panel-brand px-0 sm:px-0 md:px-0">
      <div className="px-6 sm:px-10 md:px-14">
        <SectionHead eyebrow="Visual gallery" title="Moments" accent="captured." />
      </div>
      <div
        ref={ref}
        className="ring-scene"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        <ul className="ring-track">
          {GALLERY.map((g, i) => (
            <li key={g.n} className="ring-card" style={vars({ "--a": `${i * STEP}deg` })}>
              <img src={g.src} alt={g.alt} loading="lazy" draggable={false} className="size-full object-cover" />
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 px-6 sm:px-10 md:px-14">
        <div className="flex items-center gap-3">
          <button type="button" aria-label="Previous photo" onClick={() => turn(1)} className="inline-flex size-11 items-center justify-center rounded-full border border-ivory/30 hover:bg-ivory/10">
            <ArrowLeft className="size-4" />
          </button>
          <button type="button" aria-label="Next photo" onClick={() => turn(-1)} className="inline-flex size-11 items-center justify-center rounded-full border border-ivory/30 hover:bg-ivory/10">
            <ArrowRight className="size-4" />
          </button>
          <span className="text-[0.65rem] tracking-[0.2em] text-foreground/70 uppercase">Drag to spin</span>
        </div>
        <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-xs font-bold tracking-wide text-primary-foreground uppercase hover:scale-[1.03]">
          Let's make the next one <ArrowUpRight className="size-4" />
        </Link>
      </div>
    </Panel>
  );
}
