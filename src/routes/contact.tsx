import { createFileRoute } from "@tanstack/react-router";

import { ContactSection } from "@/components/site/ContactSection";
import { WaveBackdrop } from "@/components/site/WaveBackdrop";

const title = "Contact VYBORA — Start a Conversation";
const description =
  "Brand, creator or student? Tell us what you're building, launching or imagining and start a conversation with VYBORA.";

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): { interest?: string } => {
    const value = search["interest"];
    return typeof value === "string" ? { interest: value } : {};
  },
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
  component: Contact,
});

function Contact() {
  const { interest } = Route.useSearch();
  return (
    <div className="relative isolate pt-28 pb-6">
      <WaveBackdrop className="h-[40rem]" />
      <ContactSection key={interest ?? "none"} asPageTitle {...(interest ? { defaultInterest: interest } : {})} />
    </div>
  );
}
