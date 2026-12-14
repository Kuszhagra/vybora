import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";

import { LogoMark } from "@/components/site/Logo";
import { ScrollBand, WordRise } from "@/components/site/motion";
import {
  Approach,
  CtaBand,
  Gallery,
  ImpactPanel,
  Network,
  Panel,
  Partners,
  ServicesList,
  Worlds,
} from "@/components/site/sections";
import { WaveBackdrop } from "@/components/site/WaveBackdrop";
import { BAND_WORDS, IMAGES } from "@/lib/content";

const title = "VYBORA — Campus Culture × Creator Influence";
const description =
  "VYBORA is a youth-focused creative and experiential agency connecting brands with the next generation through campus activations, events and influencer marketing.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const step = (i: number) => ({ "--i": i }) as CSSProperties;

function Index() {
  return (
    <div className="space-y-6 pb-6">
      <section className="relative isolate flex min-h-screen items-center overflow-hidden pt-32 pb-20">
        <WaveBackdrop />
        <div className="container-site grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="eyebrow rise-in">Campus activation × Influencer marketing</p>
            <h1 className="heading-display mt-6 text-5xl sm:text-6xl lg:text-7xl">
              <WordRise text="We connect brands with the" />
              <WordRise text="culture" className="text-gradient-brand" start={5} />
              <WordRise text="that moves the next generation." start={6} />
            </h1>
            <div className="rise-in mt-10 flex flex-wrap gap-3" style={step(12)}>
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
            <p className="rise-in mt-12 text-[0.65rem] tracking-[0.2em] text-muted-foreground uppercase" style={step(15)}>
              Real people. Real communities. Real influence.
            </p>
          </div>
          <div className="rise-in relative mx-auto aspect-square w-full max-w-md" style={step(8)}>
            <div className="absolute inset-6 rounded-full bg-brand/25 blur-3xl" />
            <div className="absolute inset-0 rounded-full border border-ivory/15" />
            <div className="absolute inset-10 rounded-full border border-ivory/10" />
            <LogoMark className="float-slow absolute inset-0 m-auto w-[62%] drop-shadow-2xl" />
            <div className="absolute right-0 bottom-2 flex size-28 rotate-12 items-center justify-center rounded-full bg-ivory text-center text-[0.65rem] leading-snug font-extrabold text-primary-foreground">
              CAMPUS
              <br />×<br />
              CREATORS
              <br />×<br />
              BRANDS
            </div>
          </div>
        </div>
      </section>

      <ScrollBand words={BAND_WORDS} />

      <Panel>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow">About VYBORA</p>
            <h2 className="heading-display mt-4 text-4xl sm:text-5xl">
              We understand youth culture.{" "}
              <span className="text-gradient-brand">We build experiences around it.</span>
            </h2>
            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-ivory/40 px-5 py-3 text-xs font-bold tracking-wide uppercase hover:bg-ivory/10"
            >
              More about us <ArrowUpRight className="size-4" />
            </Link>
          </div>
          <div className="group overflow-hidden rounded-2xl">
            <img
              src={IMAGES.about}
              alt="VYBORA team creating an event production behind the scenes"
              loading="lazy"
              width={1200}
              height={1500}
              className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
        </div>
      </Panel>

      <Worlds compact />
      <ServicesList />
      <Approach compact />
      <ImpactPanel />
      <Partners />
      <Network compact />
      <Gallery />
      <CtaBand title="Let's create something" accent="unforgettable." button="Start a conversation" />
    </div>
  );
}
