import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useRef, type CSSProperties, type PointerEvent } from "react";

import { GALLERY, HERO_RING_TEXT, IMAGES, STATEMENT } from "@/lib/content";
import { cn } from "@/lib/utils";

import { LogoMark } from "./Logo";
import { useScrollVar, WordRise } from "./motion";
import { Panel, SectionHead } from "./sections";
import { WaveBackdrop } from "./WaveBackdrop";

const vars = (v: Record<string, string | number>) => v as CSSProperties;

/** The mark with its always-moving backdrop: glow, ripples, orbits and a turning ring of words. */
function LivingMark() {
  return (
    <div className="hero-mark relative mx-auto aspect-square w-full max-w-md" aria-hidden="true">
      <div className="mark-aurora" />
      <span className="mark-ripple" />
      <span className="mark-ripple" style={vars({ "--n": 1 })} />
      <span className="mark-ripple" style={vars({ "--n": 2 })} />
      <div className="mark-orbit">
        <span />
      </div>
      <div className="mark-orbit mark-orbit-inner">
        <span />
      </div>
      <svg viewBox="0 0 200 200" className="mark-words absolute inset-0 size-full">
        <defs>
          <path id="mark-circle" d="M100,100 m-92,0 a92,92 0 1,1 184,0 a92,92 0 1,1 -184,0" />
        </defs>
        <text className="fill-ivory/55 text-[7.5px] font-semibold tracking-[0.34em] uppercase">
          <textPath href="#mark-circle">{HERO_RING_TEXT}</textPath>
        </text>
      </svg>
      <LogoMark className="float-slow absolute inset-0 m-auto w-[54%] drop-shadow-2xl" />
    </div>
  );
}

/** Opening scene: the hero stays pinned while the mark grows and the statement lights up word by word. */
export function HeroScene() {
  const { ref, active } = useScrollVar<HTMLElement>("pin");
  const words = STATEMENT.text.split(" ");
  return (
    <section ref={ref} data-pin={active} className="hero-scene relative isolate">
      <div className="hero-stage relative flex min-h-screen flex-col overflow-hidden">
        <WaveBackdrop />
        <div className="hero-main flex min-h-screen flex-1 items-center pt-28 pb-16">
          <div className="container-site grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="hero-copy relative z-10">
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
            <div className="hero-mark-slot rise-in" style={vars({ "--i": 8 })}>
              <LivingMark />
            </div>
          </div>
        </div>

        <div className="hero-statement py-24">
          <div className="container-site">
            <p className="eyebrow sec-num">Who we are</p>
            <p className="heading-display mt-6 max-w-5xl text-3xl sm:text-5xl lg:text-6xl" style={vars({ "--n": words.length })}>
              {words.map((raw, i) => {
                const accent = raw.startsWith("[");
                const word = raw.replace(/[[\]]/g, "");
                return (
                  <span key={`${word}-${i}`} className={cn("lit-word", accent && "text-brand-glow")} style={vars({ "--i": i })}>
                    {word}{" "}
                  </span>
                );
              })}
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-5">
              {STATEMENT.sides.map((s) => (
                <p key={s.label} className="text-sm text-foreground/85">
                  <span className="eyebrow mb-1 block">{s.label}</span>
                  {s.value}
                </p>
              ))}
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full border border-ivory/40 px-5 py-3 text-xs font-bold tracking-wide uppercase hover:bg-ivory/10"
              >
                More about us <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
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
