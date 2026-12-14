// All site copy and image lists live here so pages stay layout-only.
type AssetPointer = { url: string };

const assetModules = import.meta.glob<AssetPointer>("../assets/vybora/*.asset.json", {
  eager: true,
  import: "default",
});

function asset(name: string): string {
  const mod = assetModules[`../assets/vybora/${name}.avif.asset.json`];
  return mod?.url ?? "";
}

export const CONTACT = {
  email: "itsvybora@gmail.com",
  phoneLabel: "+91 63986 48374",
  phoneHref: "tel:+916398648374",
  instagram: "https://www.instagram.com/vybora.innn?stkn=MnIzY2ppMzJ2ODE5",
} as const;

export const IMAGES = {
  about:
    "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=1200&h=1500&fit=crop&q=75",
  campus:
    "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1200&q=80",
  creator:
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80",
} as const;

export const WORLDS = [
  {
    number: "01 / ON-GROUND",
    title: "Campus Activation",
    image: IMAGES.campus,
    alt: "Students gathered at a college campus event",
    text: "Make your brand part of campus culture. We take brands directly to college communities, creating experiences that encourage participation, interaction and genuine connections.",
    points: [
      "Campus brand activations",
      "Product sampling and demonstrations",
      "Student ambassador programmes",
      "Fest and event partnerships",
      "Campus competitions and challenges",
    ],
  },
  {
    number: "02 / DIGITAL",
    title: "Influencer Marketing",
    image: IMAGES.creator,
    alt: "A creator posing for a portrait",
    text: "Turn creator voices into brand influence. We connect brands with relevant creators who tell stories through authentic content and meaningful audience engagement.",
    points: [
      "Influencer discovery and selection",
      "Micro and macro creator campaigns",
      "Instagram Reels and YouTube integrations",
      "UGC content campaigns",
      "Campaign coordination and reporting",
    ],
  },
] as const;

export const SERVICES = [
  {
    title: "College & University Events",
    short:
      "From campus festivals to freshers' parties, we design end-to-end student experiences that capture the energy of youth culture.",
    more: "We handle everything — concept, production, artist management, brand partnerships, safety compliance, and post-event amplification.",
    features: ["Campus Festivals", "Freshers' Parties", "Cultural Fests", "Tech Fests", "Sports Tournaments", "Alumni Meets"],
  },
  {
    title: "Brand Activations",
    short:
      "Immersive brand experiences that turn passive audiences into active participants, creating measurable engagement and lasting impressions.",
    more: "We design activations that people seek out, not avoid.",
    features: ["Product Sampling", "Interactive Installations", "Pop-up Experiences", "Gamified Activations", "Influencer Events", "Retail Activations"],
  },
  {
    title: "Experiential Marketing",
    short:
      "Multi-sensory campaigns that blend physical and digital touchpoints, designed for shareability and cultural relevance.",
    more: "We create experiences that live beyond the event.",
    features: ["Immersive Environments", "AR/VR Experiences", "Social-First Design", "Community Building", "Content Amplification", "Measurement & ROI"],
  },
  {
    title: "Marketing Campaigns",
    short:
      "Integrated campaigns across social, influencer, on-ground and digital channels — unified by a strong creative core.",
    more: "We don't do siloed thinking.",
    features: ["Campaign Strategy", "Creative Concepting", "Influencer Partnerships", "Social Media Management", "Content Production", "Performance Marketing"],
  },
  {
    title: "Corporate & Youth Events",
    short:
      "Conferences, product launches, and corporate gatherings reimagined with youthful energy and modern production values.",
    more: "B2B doesn't have to be boring.",
    features: ["Product Launches", "Conferences & Summits", "Award Ceremonies", "Team Building", "Hackathons", "Leadership Retreats"],
  },
  {
    title: "Brand Collaborations & Partnerships",
    short:
      "Strategic partnerships that align brands with culture, creators and communities for authentic co-creation.",
    more: "We matchmake brands with the right cultural partners.",
    features: ["Co-branded Experiences", "Creator Partnerships", "IP Collaborations", "Cross-brand Campaigns", "Ambassador Programs", "Licensing Deals"],
  },
  {
    title: "End-to-End Event Execution",
    short:
      "Complete production management — concept, logistics, vendor coordination, technical production and on-site delivery.",
    more: "One point of accountability.",
    features: ["Concept & Design", "Vendor Management", "Technical Production", "Logistics & Operations", "Safety & Compliance", "Post-Event Reporting"],
  },
] as const;

export const APPROACH = [
  { title: "Discover", text: "Understand the brand, audience and campaign objective." },
  { title: "Activate", text: "Create relevant, memorable campus experiences." },
  { title: "Amplify", text: "Bring creators into the campaign and tell the story." },
  { title: "Engage", text: "Encourage participation, conversation and sharing." },
  { title: "Measure", text: "Review reach, engagement and campaign outcomes." },
] as const;

export const STATS = [
  { value: 50, suffix: "+", label: "Events executed" },
  { value: 100, suffix: "K+", label: "People reached" },
  { value: 25, suffix: "+", label: "Brand collaborations" },
  { value: 30, suffix: "+", label: "Campuses covered" },
  { value: 15, suffix: "+", label: "Cities activated" },
  { value: 500, suffix: "+", label: "Creators engaged" },
] as const;

export const BRAND_PARTNERS = [
  ["jiosavaan", "JioSaavn"],
  ["monster", "Monster Energy"],
  ["redbull", "Red Bull"],
  ["abhibus", "AbhiBus"],
  ["abros", "Abros"],
  ["amarujala", "Amar Ujala"],
  ["burgersingh", "Burger Singh"],
  ["cadbury", "Cadbury"],
  ["emoi", "Emoi"],
  ["ixigo", "iXigo"],
  ["polkapop", "Polka Pop"],
  ["rabrees", "Rabrees"],
  ["stockedge", "StockEdge"],
].map(([file, name]) => ({ name: name ?? "", src: asset(`brand-${file ?? ""}`) }));

export const CAMPUS_PARTNERS = Array.from({ length: 14 }, (_, i) => ({
  name: `Campus Partner ${i + 1}`,
  src: asset(`college-${String(i + 1).padStart(2, "0")}`),
}));

export const GALLERY = [
  { n: "01", alt: "VYBORA campus activation", wide: true },
  { n: "02", alt: "VYBORA event experience", wide: false },
  { n: "03", alt: "Students engaging with VYBORA", wide: false },
  { n: "05", alt: "VYBORA on-ground execution", wide: false },
  { n: "06", alt: "VYBORA brand experience", wide: false },
  { n: "04", alt: "Live crowd at VYBORA activation", wide: true },
  { n: "07", alt: "VYBORA event moment", wide: true },
  { n: "08", alt: "VYBORA activation highlight", wide: false },
  { n: "09", alt: "VYBORA campus experience", wide: false },
  { n: "10", alt: "VYBORA behind the scenes", wide: true },
].map((g) => ({ ...g, src: asset(`gallery-${g.n}`) }));

export const NETWORK = [
  {
    symbol: "✳",
    title: "For Brands",
    text: "Activate campuses, collaborate with creators and build campaigns that connect with young audiences.",
    cta: "Partner with us",
    interest: "Brand partnership",
  },
  {
    symbol: "◎",
    title: "For Creators",
    text: "Join our creator network, discover relevant brand collaborations and bring your creative voice to campaigns.",
    cta: "Join as a creator",
    interest: "Creator application",
  },
  {
    symbol: "⌁",
    title: "For Students",
    text: "Become a campus representative, participate in exciting campaigns and connect with brands and creators.",
    cta: "Join campus network",
    interest: "Campus representative",
  },
] as const;

export const WHY = [
  { title: "Youth Culture", text: "We understand the audience because we're close to it. We live in the same spaces, speak the same language, and know what moves them." },
  { title: "Creative Thinking", text: "Ideas designed to stand out, not blend in. We challenge conventions and create ideas that demand attention in crowded feeds and campuses." },
  { title: "Experiential Execution", text: "We turn concepts into real-world experiences. From ideation to on-ground delivery, we handle every detail with precision and passion." },
  { title: "Brand Integration", text: "Brands become part of the experience, not interruptions. We weave brand narratives naturally into moments people actually enjoy." },
  { title: "End-to-End Execution", text: "From concept to production to final execution. One team, seamless delivery, no handoffs, no dilution of the creative vision." },
] as const;

export const BELIEFS = [
  { title: "Culture before campaigns", text: "Start with what people care about, not just what a brand wants to say." },
  { title: "Authenticity before artificial reach", text: "Build relevant partnerships and give communities a reason to participate." },
  { title: "Creativity before convention", text: "Make every activation and creator collaboration feel considered and fresh." },
  { title: "Execution over empty promises", text: "Plan carefully, deliver responsibly and report outcomes transparently." },
  { title: "Relationships beyond transactions", text: "Build lasting connections between brands, creators and campuses." },
  { title: "Measure what matters", text: "Track the metrics that connect to the campaign's real objective." },
] as const;

export const VALUES = [
  { title: "Culture First", text: "We start with culture, not campaigns. Understanding youth culture is our foundation." },
  { title: "Bold Creativity", text: "Safe ideas are invisible. We create ideas that demand attention and spark conversation." },
  { title: "Authentic Connection", text: "Brands earn their place in culture by adding value, not interrupting it." },
  { title: "Local Insight, Global Standard", text: "Deep campus roots with world-class execution standards." },
  { title: "Collaborative Spirit", text: "The best ideas happen when clients are partners, not just briefs." },
  { title: "Measurable Impact", text: "Creativity without results is just art. We deliver both." },
] as const;

export const TESTIMONIALS = [
  {
    quote: "VYBORA understood the audience, understood the energy and delivered an experience that exceeded expectations. The campus activation for Monster Energy was one of our most successful youth campaigns to date.",
    name: "Rohit Sharma",
    role: "Brand Director, Monster Energy India",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
  },
  {
    quote: "Partnering with VYBORA felt like having an extension of our own team. They brought creative thinking, flawless execution, and a deep understanding of student culture that's rare to find.",
    name: "Priya Patel",
    role: "Marketing Head, Nescafé South Asia",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
  },
  {
    quote: "The Inter-College Gaming Championship they executed for us set a new benchmark for esports activations in India. Production quality, engagement, brand integration — everything was top-tier.",
    name: "Amit Krishnan",
    role: "Senior Brand Manager, Predator Energy",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
  },
  {
    quote: "VYBORA doesn't just execute events — they create cultural moments. Our Campus Fashion Week became the most talked-about student event of the season, with organic reach we couldn't have bought.",
    name: "Sneha Reddy",
    role: "Founder & Creative Director, Hilary Rhodha",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
  },
] as const;
