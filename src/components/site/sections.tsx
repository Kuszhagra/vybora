import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Pause, Play, Quote } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

import {
  APPROACH,
  BELIEFS,
  BRAND_PARTNERS,
  CAMPUS_PARTNERS,
  GALLERY,
  NETWORK,
  SERVICES,
  STATS,
  TESTIMONIALS,
  VALUES,
  WHY,
  WORLDS,
} from "@/lib/content";
import { cn } from "@/lib/utils";

import { useReveal, WordRise } from "./motion";
import { WaveBackdrop } from "./WaveBackdrop";

const num = (i: number) => String(i + 1).padStart(2, "0");

export function Panel({
  children,
  className,
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  const { ref, state } = useReveal<HTMLElement>();
  return (
    <section
      ref={ref}
      data-reveal={state}
      id={id}
      className={cn(
        "container-site relative isolate overflow-hidden rounded-3xl border border-border bg-card px-6 py-14 sm:px-10 md:px-14 md:py-20",
        className,
      )}
    >
      {children}
    </section>
  );
}

export function SectionHead({
  eyebrow,
  title,
  accent,
  aside,
  center,
}: {
  eyebrow: string;
  title: ReactNode;
  accent?: ReactNode;
  aside?: ReactNode;
  center?: boolean;
}) {
  return (
    <div
      className={cn(
        "mb-10 flex flex-col gap-6 md:mb-14",
        center ? "items-center text-center" : "md:flex-row md:items-end md:justify-between",
      )}
    >
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="heading-display mt-4 max-w-3xl text-4xl sm:text-5xl md:text-6xl">
          {title}
          {accent ? (
            <>
              {" "}
              <span className="text-gradient-brand">{accent}</span>
            </>
          ) : null}
        </h2>
      </div>
      {aside ? (
        <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">{aside}</p>
      ) : null}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  accent,
  text,
  headingClassName = "heading-display",
}: {
  eyebrow: string;
  title: string;
  accent: string;
  text: string;
  headingClassName?: string;
}) {
  return (
    <section className="relative isolate flex min-h-[70vh] items-center overflow-hidden pt-32 pb-20">
      <WaveBackdrop />
      <div className="container-site text-center">
        <p className="eyebrow rise-in">{eyebrow}</p>
        <h1 className={`${headingClassName} mt-5 text-4xl sm:text-6xl`}>
          <WordRise text={title} />
          <br />
          <WordRise text={accent} className="text-gradient-brand" start={title.split(" ").length} />
        </h1>
        <p className="rise-in mx-auto mt-6 max-w-xl text-base text-muted-foreground" style={{ "--i": 8 } as CSSProperties}>
          {text}
        </p>
      </div>
    </section>
  );
}

export function Worlds({ compact }: { compact?: boolean }) {
  return (
    <Panel>
      <SectionHead
        eyebrow="What we do"
        title="One ecosystem."
        accent="Two powerful worlds."
      />
      <div className="stagger grid gap-5 md:grid-cols-2">
        {WORLDS.map((w) => (
          <article key={w.title} className="group motion-card overflow-hidden rounded-2xl border border-border bg-background">
            <div className="relative aspect-[16/10] overflow-hidden">
              <img src={w.image} alt={w.alt} loading="lazy" width={1536} height={960} className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-linear-to-t from-background via-background/20 to-transparent" />
            </div>
            <div className="p-7 sm:p-8">
              <p className="eyebrow">{w.number}</p>
              <h3 className="heading-display mt-3 text-2xl">{w.title}</h3>
              {compact ? null : <p className="mt-3 text-sm text-muted-foreground">{w.text}</p>}
              <ul className="mt-5 flex flex-wrap gap-2">
                {w.points.map((p) => (
                  <li key={p} className="rounded-full border border-border bg-secondary px-3 py-1 text-xs text-foreground/85">
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </Panel>
  );
}

export function ServicesList({ detailed }: { detailed?: boolean }) {
  return (
    <Panel>
      <SectionHead
        eyebrow={detailed ? "Our capabilities" : "Services"}
        title={detailed ? "Seven core" : "What we"}
        accent={detailed ? "capabilities." : "do."}
      />
      {!detailed ? (
        <ul className="stagger grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => (
            <li key={s.title}>
              <Link to="/services" className="group flex h-full min-h-28 flex-col justify-between gap-4 bg-card p-6 sm:min-h-40 sm:gap-8 hover:bg-secondary">
                <span className="flex items-center justify-between text-xs font-semibold text-brand-glow">
                  {num(i)}
                  <ArrowUpRight className="size-4 text-muted-foreground group-hover:text-brand-glow" />
                </span>
                <h3 className="heading-display text-xl">{s.title}</h3>
              </Link>
            </li>
          ))}
          <li>
            <Link to="/services" className="bg-panel-brand flex h-full min-h-20 items-end sm:min-h-40 justify-between gap-4 p-6 text-sm font-semibold">
              See every service <ArrowRight className="size-4" />
            </Link>
          </li>
        </ul>
      ) : (
      <ol className="divide-y divide-border">
        {SERVICES.map((s, i) => (
          <li key={s.title} className="grid gap-3 py-7 sm:grid-cols-[5rem_minmax(0,1fr)]">
            <span className="heading-display text-3xl text-brand-glow/60">{num(i)}</span>
            <div className="min-w-0">
              <h3 className="text-lg font-semibold sm:text-xl">{s.title}</h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                {s.short}
              </p>
              {detailed ? (
                <ul className="mt-4 flex flex-wrap gap-2">
                  {s.features.map((f) => (
                    <li key={f} className="rounded-full border border-border bg-secondary px-3 py-1 text-xs text-foreground/85">
                      {f}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
      )}
    </Panel>
  );
}

export function Approach({ compact }: { compact?: boolean }) {
  return (
    <Panel className="bg-panel-brand shadow-panel">
      <SectionHead
        eyebrow="The VYBORA approach"
        title="One campaign. Two worlds."
        accent="More connections."
      />
      <ol className="stagger grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
        {APPROACH.map((s, i) => (
          <li key={s.title} className="border-t border-ivory/25 pt-5">
            <span className="heading-display text-4xl text-brand-glow">{num(i)}</span>
            <h3 className="mt-3 text-sm font-bold tracking-[0.12em] uppercase">{s.title}</h3>
            {compact ? null : <p className="mt-2 text-sm leading-relaxed text-foreground/75">{s.text}</p>}
          </li>
        ))}
      </ol>
    </Panel>
  );
}

function Counter({ value, suffix }: { value: number; suffix: string }) {
  // Server and first paint show the real number; it only counts up once seen.
  const [shown, setShown] = useState(value);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / 1400);
          setShown(Math.round(value * (1 - Math.pow(1 - t, 3))));
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);
  return (
    <span ref={ref} className="tabular-nums">
      {shown}
      {suffix}
    </span>
  );
}

export function StatsGrid() {
  return (
    <dl className="stagger grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
      {STATS.map((s) => (
        <div key={s.label} className="flex flex-col-reverse justify-end text-center">
          <dt className="mt-3 text-[0.65rem] font-semibold tracking-[0.18em] text-foreground/70 uppercase">
            {s.label}
          </dt>
          <dd className="font-display text-6xl text-ivory">
            <Counter value={s.value} suffix={s.suffix} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function ImpactPanel() {
  return (
    <Panel className="bg-panel-brand shadow-panel">
      <SectionHead eyebrow="Our impact" title="Measurable" accent="impact." center />
      <StatsGrid />
    </Panel>
  );
}

export function Partners() {
  return (
    <Panel>
      <SectionHead
        eyebrow="Trusted by"
        title="Brand"
        accent="partners."
        aside="13+ brands & counting"
      />
      <ul className="stagger grid grid-cols-3 gap-4 sm:grid-cols-5 lg:grid-cols-7">
        {BRAND_PARTNERS.map((b) => (
          <li key={b.name} className="flex flex-col items-center gap-2">
            <span className="flex aspect-square w-full items-center justify-center overflow-hidden rounded-2xl bg-ivory p-3">
              <img src={b.src} alt={b.name} loading="lazy" width={500} height={500} className="size-full object-contain" />
            </span>
            <span className="text-center text-xs text-muted-foreground">{b.name}</span>
          </li>
        ))}
      </ul>

      <div className="mt-16 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Where the experiences happen</p>
          <h3 className="heading-display mt-3 text-2xl sm:text-3xl">Campus partners</h3>
        </div>
        <p className="text-sm text-muted-foreground">14+ campuses nationwide</p>
      </div>
      <ul className="mt-8 grid grid-cols-4 gap-4 sm:grid-cols-7">
        {CAMPUS_PARTNERS.map((c) => (
          <li key={c.name} className="flex aspect-square items-center justify-center overflow-hidden rounded-full bg-ivory p-2">
            <img src={c.src} alt={c.name} loading="lazy" width={128} height={128} className="size-full rounded-full object-contain" />
          </li>
        ))}
      </ul>
    </Panel>
  );
}

export function Network({ compact }: { compact?: boolean }) {
  return (
    <Panel>
      <SectionHead
        eyebrow="Our network"
        title="Built for brands."
        accent="Powered by communities."
      />
      <div className="stagger grid gap-4 md:grid-cols-3">
        {NETWORK.map((n) => (
          <article key={n.title} className="motion-card flex flex-col rounded-2xl border border-border bg-background p-7">
            <span aria-hidden="true" className="text-3xl text-brand-glow">{n.symbol}</span>
            <h3 className="mt-6 text-xl font-semibold">{n.title}</h3>
            {compact ? <span className="flex-1" /> : <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{n.text}</p>}
            <Link
              to="/contact"
              search={{ interest: n.interest }}
              className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.12em] text-brand-glow uppercase hover:text-foreground"
            >
              {n.cta} <ArrowUpRight className="size-4" />
            </Link>
          </article>
        ))}
      </div>
    </Panel>
  );
}

export function Why() {
  return (
    <Panel>
      <WaveBackdrop className="opacity-50" />
      <SectionHead
        eyebrow="Why VYBORA"
        title="We don't just reach youth."
        accent="We move with them."
      />
      <div className="stagger grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {WHY.map((w, i) => (
          <article key={w.title} className="motion-card rounded-2xl border border-border bg-brand-deep/60 p-7 backdrop-blur-sm">
            <p className="eyebrow">{num(i)}</p>
            <h3 className="mt-6 text-lg font-semibold">{w.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-foreground/75">{w.text}</p>
          </article>
        ))}
      </div>
    </Panel>
  );
}

function CardGrid({ items, compact }: { items: readonly { title: string; text: string }[]; compact?: boolean }) {
  return (
    <div className="stagger grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((v, i) => (
        <div key={v.title} className="motion-card border-t border-border pt-5">
          <h3 className="text-sm font-bold tracking-[0.08em] uppercase">
            <span className="text-brand-glow">{num(i)} / </span>
            {v.title}
          </h3>
          {compact ? null : <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{v.text}</p>}
        </div>
      ))}
    </div>
  );
}

export function Beliefs() {
  return (
    <Panel>
      <SectionHead eyebrow="What we believe" title="Good campaigns start with" accent="good connections." />
      <CardGrid items={BELIEFS} compact />
    </Panel>
  );
}

export function ValuesPanel() {
  return (
    <Panel>
      <SectionHead eyebrow="Our values" title="What we" accent="stand for." />
      <CardGrid items={VALUES} />
    </Panel>
  );
}

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % TESTIMONIALS.length), 6000);
    return () => clearInterval(id);
  }, [playing]);

  return (
    <Panel>
      <SectionHead eyebrow="Testimonials" title="What our" accent="partners say." />
      <div className="mx-auto grid max-w-3xl" aria-live={playing ? "off" : "polite"}>
      {TESTIMONIALS.map((t, i) => (
      <figure key={t.name} aria-hidden={i !== index} data-active={i === index} className="testimonial-slide relative col-start-1 row-start-1 rounded-2xl bg-panel-brand p-8 sm:p-10">
        <Quote aria-hidden="true" className="absolute top-6 right-6 size-12 text-brand-glow/40" />
        <blockquote className="min-h-32 text-base leading-relaxed sm:text-lg">"{t.quote}"</blockquote>
        <figcaption className="mt-6 flex items-center gap-3">
          <img src={t.avatar} alt="" width={44} height={44} loading="lazy" className="size-11 rounded-full object-cover" />
          <div>
            <p className="text-sm font-semibold">{t.name}</p>
            <p className="text-xs text-brand-glow">{t.role}</p>
          </div>
        </figcaption>
      </figure>
      ))}
      </div>
      <div className="mt-6 flex items-center justify-center gap-3">
        {TESTIMONIALS.map((item, i) => (
          <button
            key={item.name}
            type="button"
            aria-label={`Show testimonial from ${item.name}`}
            aria-current={i === index}
            onClick={() => {
              setIndex(i);
              setPlaying(false);
            }}
            className={cn(
              "h-2 rounded-full transition-all",
              i === index ? "w-8 bg-brand-glow" : "w-2 bg-foreground/30 hover:bg-foreground/60",
            )}
          />
        ))}
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="ml-2 inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground"
        >
          {playing ? <Pause className="size-3" /> : <Play className="size-3" />}
          {playing ? "Pause" : "Play"}
        </button>
      </div>
    </Panel>
  );
}

export function Gallery() {
  return (
    <Panel className="bg-panel-brand">
      <SectionHead eyebrow="Visual gallery" title="Moments" accent="captured." />
      <ul className="stagger grid grid-cols-2 gap-3 md:grid-cols-4">
        {GALLERY.map((g) => (
          <li
            key={g.n}
            className={cn("overflow-hidden rounded-xl bg-background", g.wide ? "col-span-2 aspect-[2/1]" : "aspect-square")}
          >
            <img src={g.src} alt={g.alt} loading="lazy" className="size-full object-cover transition-transform duration-500 hover:scale-105" />
          </li>
        ))}
        <li className="col-span-2 md:aspect-[2/1]">
          <Link to="/contact" className="heading-display flex size-full items-end justify-between gap-4 rounded-xl border border-ivory/20 p-6 text-2xl hover:bg-ivory/10 sm:text-3xl">
            Let's make the next one <ArrowUpRight className="size-7 shrink-0" />
          </Link>
        </li>
      </ul>
    </Panel>
  );
}

export function CtaBand({
  title,
  accent,
  text,
  button,
}: {
  title: string;
  accent: string;
  text?: string;
  button: string;
}) {
  return (
    <Panel className="border-0 bg-cta-brand text-center shadow-panel">
      <h2 className="heading-display mx-auto max-w-3xl text-3xl sm:text-5xl">
        {title} <span className="text-brand-ink">{accent}</span>
      </h2>
      {text ? <p className="mx-auto mt-5 max-w-xl text-base text-foreground/85">{text}</p> : null}
      <Link
        to="/contact"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-bold tracking-wide text-primary-foreground uppercase transition-transform hover:scale-[1.03]"
      >
        {button} <ArrowRight className="size-4" />
      </Link>
    </Panel>
  );
}
