import { createFileRoute } from "@tanstack/react-router";

import { Beliefs, CtaBand, PageHero, Panel, ValuesPanel, Why } from "@/components/site/sections";

const title = "About VYBORA — Youth-Focused Creative & Experiential Agency";
const description =
  "We create experiences that move people. Youth-focused, culture-driven and execution-obsessed — where campus culture meets creator influence.";

export const Route = createFileRoute("/about")({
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
  component: About,
});

function About() {
  return (
    <div className="space-y-6 pb-6">
      <PageHero
        eyebrow="About VYBORA"
        title="About"
        accent="VYBORA."
        headingClassName="heading-about"
        text="We create experiences that move people. Youth-focused. Culture-driven. Execution-obsessed."
      />
      <Panel>
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <p>
              VYBORA was born from a simple truth: traditional marketing doesn't connect with Gen
              Z. They don't watch ads — they experience brands. They don't follow campaigns — they
              participate in culture.
            </p>
            <p>
              We're a creative and experiential agency built for this reality. We don't just
              organize events. We create cultural moments that live in memory, spread organically,
              and drive real business results.
            </p>
            <p>
              From campus festivals that draw 15,000 students to intimate brand activations that
              spark genuine connection, we operate at the intersection of culture, creativity, and
              execution.
            </p>
          </div>
          <h2 className="heading-display text-3xl sm:text-4xl">
            We understand youth culture.{" "}
            <span className="text-gradient-brand">We build experiences around it.</span>
          </h2>
        </div>
      </Panel>
      <Panel className="bg-panel-brand shadow-panel">
        <p className="eyebrow">The VYBORA idea</p>
        <div className="mt-5 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <h2 className="heading-display text-3xl sm:text-4xl">
            The next generation doesn't just watch brands. They experience them.
          </h2>
          <div className="space-y-5 text-sm leading-relaxed text-foreground/80 sm:text-base">
            <p>
              Young audiences shape culture through the creators they follow, the communities they
              belong to and the experiences they share. At VYBORA, we bring these worlds together.
            </p>
            <p>
              We connect brands with student communities through impactful campus activations and
              amplify those experiences through creators and influencer-led campaigns. From the
              first interaction to the final impression, we make brands part of conversations that
              matter.
            </p>
          </div>
        </div>
      </Panel>
      <ValuesPanel />
      <Beliefs />
      <Why />
      <CtaBand title="Ready to create" accent="something together?" button="Let's talk" />
    </div>
  );
}
