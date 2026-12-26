/**
 * A text summary of Lennox's résumé (public/Lennox_Prince_Jr_Resume.pdf), so
 * the portfolio chat can answer questions about his work history. When the
 * PDF changes, update this file to match.
 */

export interface ResumeRole {
  company: string;
  title: string;
  dates: string;
  /** One-line context for the role, from the résumé. */
  context?: string;
  highlights: string[];
}

export const resume = {
  headline: "AI Product Design & Engineering Leader",
  summary:
    "I lead product design across enterprise platforms and the products I " +
    "build as a founder. At Goldman Sachs, I focus on how lending teams review " +
    "automated actions and share work within their access permissions. At " +
    "Fidelity Charitable, I led the redesign of an internal donor platform " +
    "into a configurable B2B offering. I bring research, product strategy, and " +
    "hands-on engineering together to turn complex operational needs into " +
    "products teams can use.",
  expertise: [
    "AI Product Strategy",
    "AI UX Engineering",
    "Enterprise Platform Modernization",
    "Workflow Automation",
    "Entitlement & Permission Design",
    "Design Systems & Developer Tooling",
    "User Research",
    "Fintech",
    "Design-to-Code Implementation",
    "Cross-Functional Leadership",
  ],
  experience: [
    {
      company: "Goldman Sachs",
      title: "AI UX Engineer",
      dates: "Oct 2026 – Present",
      context:
        "Lending modernization initiative to consolidate approximately 42 internal products into one platform.",
      highlights: [
        "Define how lending teams share tasks across departments while each operator sees only the work and communications their entitlements allow.",
        "Design AI-assisted workflows that automate repeatable lending actions and show operators what the system did.",
        "Build shared design tools and release checks that help teams track, verify, and audit UX changes, and implement product logic and interaction patterns in the repository with Claude Code.",
        "Connect Confluence, Figma, and Claude to automate design and research workflows.",
      ],
    },
    {
      company: "Fidelity Investments (Fidelity Charitable)",
      title: "Senior UX Designer",
      dates: "Apr 2025 – Oct 2026",
      highlights: [
        "Managed the modernization of Fidelity Charitable's legacy donor platform into a configurable B2B offering for financial firms, using research with advisors, donors, and operations teams to inform the enterprise roadmap and commercialization planning.",
        "Implemented a content management system (CMS) to support white-label offerings and defined standards for firm-specific branding, content, and typography on a shared platform.",
        "Enabled sales teams to demonstrate firm-specific configurations in Figma without engineering support.",
      ],
    },
    {
      company: "Superfile",
      title: "Senior Product Designer",
      dates: "May 2024 – Apr 2025",
      context: "Expanded a creator-focused platform into an enterprise-ready content platform.",
      highlights: [
        "Translated founder vision into an executable product strategy, leading end-to-end design for a secure content platform spanning creator workflows, content protection, and enterprise expansion.",
        "Designed permission workflows for individual and organizational accounts, covering team roles, folder access, shared libraries, and expiring access.",
        "Defined creator monetization and access models that balanced content protection, paywall mechanics, and secure sharing across multiple user states.",
        "Designed the enterprise operating model, introducing organizational structures, administrative controls, shared libraries, and differentiated access that were later implemented in production.",
      ],
    },
    {
      company: "Synctera",
      title: "Senior Product Designer",
      dates: "Oct 2023 – Mar 2024 (ended in company-wide layoffs)",
      context:
        "Designed internal fintech infrastructure tools for fraud detection, risk monitoring, and financial operations.",
      highlights: [
        "Reduced wrongful transaction blocks by 20% through a fraud-monitoring workflow redesign and collaboration on alert logic, improving risk signals, prioritization, and duplicate handling.",
        "Mapped end-to-end case workflows across fintech clients, Synctera operations, and banking partners, defining clearer states, escalation paths, and ownership for high-risk decisions.",
        "Re-architected the analyst experience around alert review, transaction investigation, account freezes, evidence documentation, escalation, and case resolution.",
        "Shaped how third-party risk data and internal signals were surfaced, grouped, and prioritized, creating a task-focused operations dashboard for daily analyst work.",
      ],
    },
    {
      company: "Doorvest",
      title: "Founding Product Designer (Oct 2021 – Feb 2023), then Product Design Contractor (Feb 2023 – Feb 2025)",
      dates: "Oct 2021 – Feb 2025",
      context: "Turned a transactional home-buying experience into an investor operating system.",
      highlights: [
        "Reduced customer support dependency by 20% by redesigning how investors discovered and reserved properties and completed onboarding.",
        "As sole product designer, partnered with product and engineering to expand the marketplace into a platform for onboarding, acquisition, ownership, and repeat investment.",
        "Defined recommendation logic and home preference models using investor likes, dislikes, financial preferences, and property characteristics.",
        "Led investor-facing portfolio experiences across maintenance and work orders, documents, tax information, property status, and account management.",
        "Integrated technology from an acquired company into the Doorvest ecosystem, establishing UI patterns that aligned with the broader platform.",
        "Built the Figma design system and documented components in Storybook.",
      ],
    },
    {
      company: "Pareto Intelligence",
      title: "Lead UX Designer",
      dates: "Mar 2020 – Aug 2022",
      context:
        "Enterprise healthcare analytics platform used by organizations including Cigna, Blue Cross Blue Shield, and Humana for claims reconciliation, payment integrity, eligibility, and financial reporting.",
      highlights: [
        "Owned UX across the analytics platform and its supporting services, working with about 15 engineers and cybersecurity partners.",
        "Designed high-density dashboards for claims reconciliation, payment integrity, overpayment identification, eligibility, and government reimbursement analysis.",
        "Defined information hierarchy, drill-down behavior, filtering, tables, and visualization standards for complex financial and healthcare data in Tableau.",
        "Adapted visualization patterns to technical constraints during a Tableau-to-Looker evaluation.",
      ],
    },
    {
      company: "Lambda School",
      title: "UX Design Lead / Instructor",
      dates: "Aug 2019 – May 2020",
      highlights: [
        "Mentored designers through critique, workshops, and UX instruction, coaching them on interaction design, prototyping, and collaboration with engineering.",
        "Facilitated design sprints and engineering-focused design reviews, establishing stronger practices around documentation, handoff, and implementation.",
      ],
    },
  ] satisfies ResumeRole[],
  /** Founder and consulting work, concurrent with full-time roles. */
  ventures: [
    {
      company: "Ambasdr",
      title: "Co-Founder & Product Designer",
      dates: "Jun 2025 – Present",
      context: "Professional profiles people can ask about portfolios, resumes, and other shared material.",
      highlights: [
        "Shape the product direction for a conversational professional profile, defining how people share their work and what visitors can ask about it.",
        "Partner with a senior AI engineer to define how profile conversations use the materials each person has shared.",
        "Build the iOS and Android app in React Native and Expo, from accessible components to sign-in and CI-driven builds for app store testing.",
      ],
    },
    {
      company: "BLCKSHT",
      title: "Co-Founder and AI Product Engineer",
      dates: "Apr 2026 – Present",
      context: "Consumer recommendation platform for culturally relevant events and experiences.",
      highlights: [
        "Set catalog quality standards for a listing pipeline that validates and curates 11,000+ Black-owned business records, routing uncertain listings to manual review.",
        "Lead iOS and Android product design and development, using live user feedback to refine interactions on both platforms.",
      ],
    },
    {
      company: "M13",
      title: "Product Design Consultant",
      highlights: [
        "Partnered with venture-backed founders to shape product strategy, validate concepts, and accelerate MVP development through Figma prototypes and AI-assisted prototyping.",
      ],
    },
  ] satisfies (Omit<ResumeRole, "dates"> & { dates?: string })[],
  tools: {
    "AI & Development": "Claude Code · Codex · Cursor · HTML/CSS · React Native · Expo · Supabase · Git · GitHub",
    Design: "Figma · FigJam · Storybook · Figma MCP · Design Systems · Prototyping",
    Analytics: "GA4 · Amplitude · Microsoft Clarity · Tableau · Looker",
    Product: "Jira · Linear · Notion · Confluence · Miro",
  },
  education: [
    "Northampton Community College — Associate of Arts, Psychology",
    "Lambda School — UX Design Certification",
  ],
};
