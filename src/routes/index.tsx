import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight } from "lucide-react";

import { ContactSection } from "@/components/site/ContactSection";
import { LogoMark } from "@/components/site/Logo";
import {
  Approach,
  Beliefs,
  CtaBand,
  Gallery,
  ImpactPanel,
  Network,
  Panel,
  Partners,
  ServicesList,
  Testimonials,
  Why,
  Worlds,
} from "@/components/site/sections";
import { WaveBackdrop } from "@/components/site/WaveBackdrop";
import { IMAGES } from "@/lib/content";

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

function Index() {
  return (
    <div className="space-y-6 pb-6">
      <section className="relative isolate flex min-h-screen items-center overflow-hidden pt-32 pb-20">
        <WaveBackdrop />
        <div className="container-site grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="eyebrow">Campus activation × Influencer marketing</p>
            <h1 className="heading-display mt-6 text-5xl sm:text-6xl lg:text-7xl">
              We connect brands with the <span className="text-gradient-brand">culture</span> that
              moves the next generation.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              From college campuses to digital communities, we turn brand campaigns into real
              experiences and authentic conversations — events, activations and moments that people
              don't just attend, they remember.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-xs font-bold tracking-wide text-primary-foreground uppercase transition-transform hover:scale-[1.03]"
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
            <p className="mt-12 text-[0.65rem] tracking-[0.2em] text-muted-foreground uppercase">
              Real people. Real communities. Real influence.
            </p>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-md">
            <div className="absolute inset-6 rounded-full bg-brand/25 blur-3xl" />
            <div className="absolute inset-0 rounded-full border border-ivory/15" />
            <div className="absolute inset-10 rounded-full border border-ivory/10" />
            <LogoMark className="absolute inset-0 m-auto w-[62%] text-ivory drop-shadow-2xl" />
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

      <Panel>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow">About VYBORA</p>
            <h2 className="heading-display mt-4 text-4xl sm:text-5xl">
              We understand youth culture.{" "}
              <span className="text-gradient-brand">We build experiences around it.</span>
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground sm:text-base">
              VYBORA is a creative and experiential agency focused on creating meaningful
              connections between brands and young audiences through events, activations, campaigns
              and experiences.
            </p>
            <p className="mt-8 font-display text-xl leading-tight font-bold uppercase italic sm:text-2xl">
              The next generation doesn't just watch brands. They experience them.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Young audiences shape culture through the creators they follow, the communities they
              belong to and the experiences they share. We connect brands with student communities
              through impactful campus activations and amplify those experiences through creators
              and influencer-led campaigns.
            </p>
            <Link to="/about" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-glow hover:text-foreground">
              More about us <ArrowUpRight className="size-4" />
            </Link>
          </div>
          <div className="relative">
            <img
              src={IMAGES.about}
              alt="VYBORA team creating an event production behind the scenes"
              loading="lazy"
              width={1200}
              height={1500}
              className="aspect-[4/5] w-full rounded-2xl object-cover"
            />
            <figure className="absolute -bottom-6 left-4 max-w-xs rounded-xl border border-border bg-card p-5 shadow-panel sm:-left-6">
              <blockquote className="text-sm leading-relaxed">
                "We don't just organize events. We create cultural moments that resonate long after
                the lights go down."
              </blockquote>
              <figcaption className="mt-3 text-xs text-brand-glow">— Founding Team</figcaption>
            </figure>
          </div>
        </div>
      </Panel>

      <Worlds />
      <ServicesList />
      <Approach />
      <ImpactPanel />
      <Partners />
      <Network />
      <Why />
      <Beliefs />
      <Testimonials />
      <Gallery />
      <CtaBand
        title="Let's create something"
        accent="unforgettable."
        text="Have an idea, a campus, a brand or an experience in mind? Let's build it."
        button="Start a conversation"
      />
      <ContactSection />
    </div>
  );
}
