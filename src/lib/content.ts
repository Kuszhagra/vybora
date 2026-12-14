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
  creator: asset("world-creator"),
} as const;

export const BAND_WORDS = ["Campus", "Creators", "Culture", "Content", "Brands", "Experiences"] as const;

export const HERO_RING_TEXT = "Campus activation ✦ Influencer marketing ✦ Brands ✦ Creators ✦ Culture ✦";

export const WORLDS = [
  {
    number: "ON-GROUND",
    title: "Campus Activation",
    accent: "Brands, inside the campus.",
    image: IMAGES.campus,
    alt: "Students gathered at a college campus event",
    text: "We take brands inside colleges so students meet them in person, not just in ads. One team plans it, builds it and runs it on the day.",
    items: [
      { title: "Fests and events", text: "Stalls, stages and brand slots at college fests and our own events." },
      { title: "Sampling and demos", text: "Students try the product in person, right where they hang out." },
      { title: "Student ambassadors", text: "Campus reps who keep the brand visible all semester." },
      { title: "Competitions and challenges", text: "Contests that get students taking part and posting." },
    ],
    points: ["Cultural fests", "Tech fests", "Freshers' parties", "Sports tournaments", "Pop-ups", "Gaming zones"],
    stats: [
      { value: "30+", label: "Campuses" },
      { value: "15+", label: "Cities" },
    ],
    cta: "Plan a campus activation",
    interest: "Campus activation",
  },
  {
    number: "DIGITAL",
    title: "Influencer Marketing",
    accent: "Brands, inside the feed.",
    image: IMAGES.creator,
    alt: "A creator filming herself, surrounded by green light trails",
    text: "Young audiences trust the creators they already follow. We put your brand in those feeds and run the whole campaign, from brief to report.",
    items: [
      { title: "Find the right creators", text: "Shortlisted by audience, niche and city, not just follower count." },
      { title: "Plan the content", text: "Reels, YouTube integrations and UGC built around one clear message." },
      { title: "Run the campaign", text: "Briefs, approvals, posting dates and payments handled by us." },
      { title: "Report the results", text: "Reach, views, engagement and clicks in one clear report." },
    ],
    points: ["Micro creators", "Macro creators", "Campus creators", "Instagram Reels", "YouTube", "UGC", "Product seeding", "Event appearances"],
    stats: [
      { value: "500+", label: "Creators" },
      { value: "100K+", label: "People reached" },
    ],
    cta: "Plan a creator campaign",
    interest: "Influencer marketing",
  },
] as const;

export const SERVICES = [
  {
    title: "College & University Events",
    short: "End-to-end student experiences, from campus festivals to freshers' parties.",
    features: ["Campus Festivals", "Freshers' Parties", "Cultural Fests", "Tech Fests", "Sports Tournaments", "Alumni Meets"],
  },
  {
    title: "Brand Activations",
    short: "Immersive brand experiences that turn audiences into participants.",
    features: ["Product Sampling", "Interactive Installations", "Pop-up Experiences", "Gamified Activations", "Influencer Events", "Retail Activations"],
  },
  {
    title: "Experiential Marketing",
    short: "Multi-sensory campaigns built for shareability and cultural relevance.",
    features: ["Immersive Environments", "AR/VR Experiences", "Social-First Design", "Community Building", "Content Amplification", "Measurement & ROI"],
  },
  {
    title: "Marketing Campaigns",
    short: "Integrated campaigns across social, influencer, on-ground and digital.",
    features: ["Campaign Strategy", "Creative Concepting", "Influencer Partnerships", "Social Media Management", "Content Production", "Performance Marketing"],
  },
  {
    title: "Influencer Marketing",
    short: "Creator campaigns planned, run and reported from brief to results.",
    features: ["Influencer Discovery", "Micro & Macro Campaigns", "Instagram Reels", "YouTube Integrations", "UGC Content", "Campaign Reporting"],
  },
  {
    title: "Creator Partnerships",
    short: "Long-term tie-ups between brands and the creators their audience trusts.",
    features: ["Brand Ambassadors", "Creator Matchmaking", "Co-created Content", "Product Seeding", "Event Appearances", "Contracts & Coordination"],
  },
  {
    title: "Creator Economy",
    short: "Helping creators grow, earn and work with brands through our network.",
    features: ["Creator Network", "Campus Creators", "Brand Deals", "Content Guidance", "Community Building", "Creator Events"],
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

// A partner without a logo file yet has an empty src and is shown as its name.
export const BRAND_PARTNERS = [
  ["jiosavaan", "JioSaavn"],
  ["monster", "Monster Energy"],
  ["redbull", "Red Bull"],
  ["abhibus", "AbhiBus"],
  ["amarujala", "Amar Ujala"],
  ["cadbury", "Cadbury"],
  ["ixigo", "iXigo"],
  ["stockedge", "StockEdge"],
  ["redchief", "Red Chief"],
  ["acnestar", "Acne Star"],
  ["collegerivals", "College Rivals"],
  ["krafton", "Krafton"],
  ["swish", "Swish"],
  ["airindia", "Air India"],
  ["campusshoes", "Campus Shoes"],
  ["infinix", "Infinix"],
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
  { title: "Youth Culture", text: "We understand the audience because we're close to it." },
  { title: "Creative Thinking", text: "Ideas designed to stand out, not blend in." },
  { title: "Experiential Execution", text: "We turn concepts into real-world experiences." },
  { title: "Brand Integration", text: "Brands become part of the experience, not interruptions." },
  { title: "End-to-End Execution", text: "From concept to production to final execution." },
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
    quote: "VYBORA understood the audience, understood the energy and delivered an experience that exceeded expectations.",
    name: "Rohit Sharma",
    role: "Brand Director, Monster Energy India",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
  },
  {
    quote: "Partnering with VYBORA felt like having an extension of our own team.",
    name: "Priya Patel",
    role: "Marketing Head, Nescafé South Asia",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
  },
  {
    quote: "The Inter-College Gaming Championship they executed for us set a new benchmark for esports activations in India.",
    name: "Amit Krishnan",
    role: "Senior Brand Manager, Predator Energy",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
  },
  {
    quote: "VYBORA doesn't just execute events — they create cultural moments.",
    name: "Sneha Reddy",
    role: "Founder & Creative Director, Hilary Rhodha",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
  },
] as const;
