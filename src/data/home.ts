/**
 * Content for the single-page LENXPRINCE DESIGN home. Transcribed from the
 * portfolio design (Figma). One object per section; components read from here.
 */

/* ---------------------------------------------------------------- Hero --- */
export const hero = {
  eyebrow: "AI Product Engineer",
  intro:
    "Every product starts with uncertainty. My work is deciding how the " +
    "system underneath should behave, then shaping the surface until it " +
    "feels obvious to use. Working across UX, AI, and development lets me " +
    "carry a product from the first hard questions through to working " +
    "software.",
  sideLabel: "/Selected Work",
  portrait: "/img/portrait.jpg",
  /** Line under the split name on the home hero (from the Figma design). */
  meta: "Co-Founder & AI Product Engineer · Dallas, TX",
};

/** Lennox's sketch avatar (transparent PNG), used in the hero. */
export const avatar = { src: "/img/avatar-sketch.png", width: 600, height: 657 };

/** The same sketch standing (transparent PNGs, one 519×1182 canvas), used in
 *  About: hands in pockets, and the waving pose split into body and hand. */
export const avatarStanding = {
  stand: "/img/about-stand.png",
  waveBody: "/img/about-wave-body.png",
  waveHand: "/img/about-wave-hand.png",
  width: 519,
  height: 1182,
};

/**
 * Scroll-scrubbed hero animation (Apple-style). Frames live in
 * public/frames/hero (720×544, source-limited). The head-turn + sweeping glass
 * bands scrub with scroll under the pinned hero composition.
 */
export const scrollVideo = {
  basePath: "/frames/hero",
  frameCount: 122,
  ext: "jpg",
  pad: 3,
  /** Scroll distance the hero pins for — taller = slower scrub. */
  scrollHeight: "280vh",
};

/* -------------------------------------------------------- Introduction --- */
export const introduction = {
  eyebrow: "Introduction",
  /** `lead` + `body` are concatenated and filled word-by-word by IntroFill. */
  lead: "Growing up in New York ",
  body:
    "taught me to appreciate different cultures, perspectives, and " +
    "the stories people carry with them. Moving across the country taught me " +
    "to embrace those differences rather than assume them away. That mindset " +
    "shapes every product I design, helping me connect complex systems, " +
    "business goals, and human needs into experiences that feel natural for " +
    "everyone involved.",
};

/* ---------------------------------------------------------------- About --- */
/**
 * Home "About me" block. The full bio is Lennox's own (the /about page text and
 * the introduction above); the TL;DR only restates facts from that bio and
 * from site.ts.
 */
export const about = {
  headline:
    "I design the system first, then the details that make it feel intuitive.",
  bio: [
    "I'm an AI Product Engineer and founder based in Dallas. I work across " +
      "UX, AI, and development, which usually means designing the logic " +
      "underneath a product as much as the screens on top of it.",
    "Growing up in New York taught me to appreciate different cultures, " +
      "perspectives, and the stories people carry with them. Moving across the " +
      "country taught me to embrace those differences rather than assume them " +
      "away. That mindset shapes every product I design.",
    "My experience spans fintech, healthcare, prop tech and AI platforms for " +
      "creators. I've designed tools for investigating fraud, helped people " +
      "navigate real estate investing, made Fidelity Charitable's donor " +
      "platform configurable for financial firms, and now I am at Goldman " +
      "Sachs working on AI implementation and Product Design.",
    "As co-founder of Ambasdr, I design and develop a mobile app that lets " +
      "people have a conversation with someone's professional experience. " +
      "Working directly with AI, from shaping the interactions to implementing " +
      "the product, has expanded how I think about design and what I can bring " +
      "to life.",
    "The fit of an outfit, the balance of colors, the way light falls on " +
      "someone's face: those things get my attention. Photography through " +
      "Lenxprince gives me another way to explore expression and identity, and " +
      "that eye follows me into product work.",
  ],
  tldr: [
    { label: "Role", value: "AI Product Engineer · founder" },
    { label: "Based in", value: "Dallas, TX" },
    { label: "Now", value: "Goldman Sachs, AI implementation and product design · co-founder of Ambasdr" },
    { label: "Domains", value: "Fintech · Healthcare · AI · Security · Creator platforms" },
    { label: "Works across", value: "UX, AI and front-end development (React, React Native)" },
  ],
};

/* --------------------------------------------------------- Case studies --- */
export type CardTheme = "green" | "cream" | "black" | "navy";

export interface CaseStudy {
  slug: string;
  title: string;
  /** Optional highlighted tail of the title (used on the black card). */
  titleHighlight?: string;
  theme: CardTheme;
  tags: string[];
  description: string;
  image: string;
  href: string;
  /**
   * Headline result, revealed in the card's hover notch. Values are lifted
   * verbatim from the study's own stats block — never estimated here. Omit on
   * a study that has no measured outcome yet and the card renders no notch.
   */
  outcome?: { value: string; label: string };
  /** Brand name shown on the home carousel card. */
  project: string;
  /** Card background (the study's own brand band). */
  band: string;
  /** Light text on the band? (false for light bands). */
  bandDark: boolean;
  /** Product visual for the carousel card (a real screen from the study). */
  cardImage: { src: string; width: number; height: number };
  /**
   * Up to three results for the carousel card. Each value is the study's own
   * measured number; labels are shortened from the study's own wording.
   */
  cardStats: { value: string; label: string }[];
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "real-estate-investing",
    project: "Doorvest",
    band: "#4ea37c",
    bandDark: true,
    cardImage: { src: "/img/cases/doorvest/hero-home.png", width: 1531, height: 887 },
    cardStats: [
      { value: "+40%", label: "home reservations, 3 months after launch" },
      { value: "+13.8%", label: "visitors who went on to reserve" },
      { value: "~80%", label: "more visits lasting past 5 minutes" },
    ],
    outcome: { value: "+40%", label: "Increase in home reservations" },
    title: "Making Real Estate Investing Feel Simple",
    theme: "green",
    tags: ["Marketplace Design", "End 2 End Experience", "Design System"],
    description:
      "Designed the end-to-end investment experience, from onboarding through " +
      "portfolio management, helping first-time investors navigate one of " +
      "life's biggest financial decisions with confidence.",
    image: "/img/cases/case-real-estate.png",
    href: "#contact",
  },
  {
    slug: "trust-at-scale",
    project: "Synctera",
    band: "#1b2470",
    bandDark: true,
    cardImage: { src: "/img/cases/synctera/hero-cases.png", width: 1800, height: 1280 },
    cardStats: [
      { value: "20%", label: "fewer wrongful transaction blocks" },
      { value: "3→1", label: "tools unified into one flow" },
    ],
    outcome: { value: "3→1", label: "Fragmented tools unified into one flow" },
    title: "Designing for Trust at Scale",
    theme: "cream",
    tags: ["Operational UX", "Decision Support"],
    description:
      "Reimagined fraud monitoring and case resolution workflows, giving " +
      "analysts faster access to the information they needed while reducing " +
      "operational complexity.",
    image: "/img/cases/case-trust.png",
    href: "#contact",
  },
  {
    slug: "secure-file-sharing",
    project: "Superfile",
    band: "#1f1f1f",
    bandDark: true,
    cardImage: { src: "/img/cases/superfile/pay-states.png", width: 1704, height: 1544 },
    cardStats: [
      { value: "$14M+", label: "raised during the 0→1 period" },
      { value: "0 → 1", label: "pay-to-unlock flow, shipped end to end" },
      { value: "1 flow", label: "payments across macOS and web" },
    ],
    outcome: { value: "$14M+", label: "Raised during the 0→1 period" },
    title: "Rethinking",
    titleHighlight: "Secure File Sharing",
    theme: "black",
    tags: ["Zero-to-One Product", "Platform Architecture"],
    description:
      "Designed a new approach to secure file distribution, combining DRM, " +
      "payments, and streaming into a seamless product experience for " +
      "creators and businesses.",
    image: "/img/cases/case-secure.png",
    href: "#contact",
  },
  {
    slug: "digital-identity",
    project: "Ambasdr",
    band: "#1c1c1a",
    bandDark: true,
    cardImage: { src: "/img/cases/ambasdr/home-hero.png", width: 2880, height: 1800 },
    cardStats: [
      { value: "500", label: "waitlist signups ahead of launch" },
      { value: "450+", label: "research and validation conversations" },
      { value: "0 → 1", label: "built across web, iOS and Android" },
    ],
    outcome: { value: "500", label: "Waitlist signups before beta" },
    title: "Reimagining Digital Identity",
    theme: "cream",
    tags: ["AI Identity", "Conversation Design"],
    description:
      "Leading product strategy and experience design for an AI-powered " +
      "profile platform that helps professionals tell their story through " +
      "intelligent conversations.",
    image: "/img/cases/case-identity.png",
    href: "#contact",
  },
  {
    slug: "healthcare-data",
    project: "Pareto Intel",
    band: "#003f6b",
    bandDark: true,
    cardImage: { src: "/img/cases/pareto/hero-dashboard.png", width: 1800, height: 1012 },
    cardStats: [
      { value: "25%", label: "less time on core analyst tasks" },
      { value: "30%", label: "fewer user errors on the same tasks" },
    ],
    outcome: { value: "25%", label: "Reduction in task completion time" },
    title: "Making Healthcare Data Understandable",
    theme: "navy",
    tags: ["Information Design", "Healthcare Analytics"],
    description:
      "Designed dashboards and reporting systems that helped healthcare " +
      "organizations turn complex financial and operational data into " +
      "actionable decisions.",
    image: "/img/cases/case-healthcare.png",
    href: "#contact",
  },
];

/* -------------------------------------------------------- Side projects --- */
export interface SideProject {
  name: string;
  /** Card headline under the name. */
  title?: string;
  description: string;
  image?: { src: string; width: number; height: number };
  band: string;
  /** Up to three results, each the project's own measured number. */
  stats?: { value: string; label: string }[];
  links: { label: string; href: string }[];
}

/** Lennox's own side projects. The home page hides the section (and its nav
 *  link) while this is empty, and ends the row with a "coming soon" card. */
export const sideProjects: SideProject[] = [
  {
    name: "BLCKSHT",
    title: "Finding your people in a new city",
    description:
      "I moved to Dallas without knowing anyone or where to go, so I " +
      "co-founded BLCKSHT, an app that helps people find events, food and " +
      "experiences rooted in Black culture. We went from first commit in " +
      "January to a public App Store launch in October 2026.",
    image: { src: "/img/cases/blcksht/card.webp", width: 1920, height: 1080 },
    band: "#5D3A9B",
    stats: [
      { value: "13", label: "cities" },
      { value: "1,000+", label: "Black-owned restaurants" },
      { value: "270", label: "members and growing" },
    ],
    links: [
      { label: "Read case study", href: "/work/blcksht" },
      { label: "Visit blcksht.com", href: "https://www.blcksht.com" },
    ],
  },
];

/* ------------------------------------------------------------ Approach --- */
export interface ApproachItem {
  n: string;
  title: string;
  body: string;
}

export const approach: ApproachItem[] = [
  {
    n: "01",
    title: "Listen",
    body: "Every project starts by understanding people, not requirements.",
  },
  {
    n: "02",
    title: "Simplify",
    body: "I break complex systems into clear, approachable experiences.",
  },
  {
    n: "03",
    title: "Prototype",
    body: "Working software teaches faster than perfect documentation.",
  },
  {
    n: "04",
    title: "Align",
    body: "The best products emerge when engineering, design, and business move together.",
  },
  {
    n: "05",
    title: "Scale",
    body: "I design systems that continue creating value long after launch.",
  },
  {
    n: "06",
    title: "Refine",
    body: "Great products aren't finished; they evolve with the people who use them.",
  },
];

/* ------------------------------------------------------------- Clients --- */
export interface Client {
  name: string;
  url: string;
  href: string;
}

export const clients: Client[] = [
  { name: "Fidelity Charitable", url: "Fidelitycharitable.org", href: "https://www.fidelitycharitable.org" },
  { name: "Savrr Inc.", url: "Savrrapp.com", href: "https://savrrapp.com" },
  { name: "Superfile", url: "Superfile.com", href: "https://superfile.com" },
  { name: "Synctera", url: "Synctera.com", href: "https://synctera.com" },
  { name: "Doorvest", url: "Doorvest.com", href: "https://doorvest.com" },
  { name: "M13", url: "M13.co", href: "https://m13.co" },
  { name: "Pareto Intel", url: "Paretointel.com", href: "https://paretointel.com" },
];

/* ------------------------------------------------------------- Contact --- */
export const contact = {
  greeting: "Hey! What would you like to know?",
  suggestions: [
    "How fast can you start?",
    "What kind of teams do you work with?",
    "What's your availability?",
    "What does a typical week look like?",
  ],
};
