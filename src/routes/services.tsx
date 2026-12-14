import { createFileRoute } from "@tanstack/react-router";

import { Approach, CtaBand, PageHero, ServicesList, Worlds } from "@/components/site/sections";

const title = "Services — Campus Activations, Events & Influencer Marketing | VYBORA";
const description =
  "Campus activations, influencer marketing, brand activations, experiential marketing, creator partnerships and the creator economy. Seven core capabilities, one seamless team.";

export const Route = createFileRoute("/services")({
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
  component: Services,
});

function Services() {
  return (
    <div className="space-y-6 pb-6">
      <PageHero
        eyebrow="What we do"
        title="What we"
        accent="do."
        text="Seven core capabilities. One seamless team. End-to-end delivery."
      />
      <Worlds />
      <ServicesList detailed />
      <Approach />
      <CtaBand
        title="Need something"
        accent="custom?"
        text="We love a challenge. Tell us what you're building."
        button="Start a project"
      />
    </div>
  );
}
