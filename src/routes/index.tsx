import { createFileRoute } from "@tanstack/react-router";

import { ScrollBand } from "@/components/site/motion";
import { Approach, CtaBand, ImpactPanel, Network, Partners, ServicesList, Worlds } from "@/components/site/sections";
import { GalleryRing, HeroScene, ScaleMedia } from "@/components/site/showpieces";
import { BAND_WORDS } from "@/lib/content";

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
      <HeroScene />
      <ScrollBand words={BAND_WORDS} />
      <ScaleMedia />
      <Worlds compact />
      <ServicesList />
      <Approach compact />
      <ImpactPanel />
      <Partners />
      <Network compact />
      <GalleryRing />
      <CtaBand title="Let's create something" accent="unforgettable." button="Start a conversation" />
    </div>
  );
}
