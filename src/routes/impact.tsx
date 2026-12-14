import { createFileRoute } from "@tanstack/react-router";

import {
  CtaBand,
  Gallery,
  Network,
  PageHero,
  Panel,
  Partners,
  StatsGrid,
  Testimonials,
} from "@/components/site/sections";

const title = "Impact — Events, Reach & Brand Partners | VYBORA";
const description =
  "Numbers that matter. Experiences that last. See the events, campuses, creators and brand partners behind VYBORA's work.";

export const Route = createFileRoute("/impact")({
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
  component: Impact,
});

function Impact() {
  return (
    <div className="space-y-6 pb-6">
      <PageHero
        eyebrow="Our impact"
        title="Measurable"
        accent="impact."
        text="Numbers that matter. Experiences that last. Results that speak."
      />
      <Panel className="bg-panel-brand shadow-panel">
        <h2 className="sr-only">Our numbers</h2>
        <StatsGrid />
      </Panel>
      <Partners />
      <Network />
      <Testimonials />
      <Gallery />
      <CtaBand title="Want to see your" accent="numbers here?" button="Let's build something" />
    </div>
  );
}
