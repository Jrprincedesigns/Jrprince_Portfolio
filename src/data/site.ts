/**
 * Global site configuration — the single source of truth for identity,
 * navigation, and contact links.
 */

export const site = {
  name: "Lennox Prince",
  /** Full name as he introduces himself in prose (the About bio). */
  fullName: "Lennox Prince Jr.",
  wordmark: { lead: "LENX", mid: "PRINCE", tail: "DESIGN." },
  shortName: "LENXPRINCE",
  role: "Senior Product Designer",
  /** Short art line set over the portrait in the scrolling hero. */
  tagline: "Designing Intelligence for Modern Products",
  /** Plain statement for the first screen: what he does, in his own words
   *  (the About page headline), and the domains he works in. */
  positioning:
    "I design the system first, then the details that make it feel intuitive.",
  focus: "Fintech · Healthcare · AI · Security · Creator platforms",
  /** Résumé PDF in /public. */
  resume: "/Lennox_Prince_Jr_Resume.pdf",
  description:
    "Lennox Prince is a Senior Product Designer and founder in Dallas, TX, " +
    "working across UX, AI, and development in fintech, healthcare, and " +
    "creator platforms.",
  url: "https://www.jrprince.design",
  email: "lennoxprincejr1@gmail.com",
  location: "Dallas, TX",
  availability: "Available to work",
  socials: [
    { label: "LinkedIn", short: "in", href: "https://www.linkedin.com/in/lennox-prince" },
    { label: "TikTok", short: "TT", href: "https://www.tiktok.com/@theuxguy_jr" },
  ],
  nav: [
    { label: "About", href: "/about" },
    { label: "Case Studies", href: "/#case-studies" },
    { label: "Contact", href: "/#contact" },
  ],
} as const;

export type Site = typeof site;
