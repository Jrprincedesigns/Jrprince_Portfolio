import { GoogleGenAI } from "@google/genai";
import { caseOrder, getCaseStudy } from "@/data/caseStudyContent";
import { isLockedCase } from "@/data/lockedCases";
import { about, approach, clients } from "@/data/home";
import { resume } from "@/data/resume";
import { site } from "@/data/site";

/**
 * Server-only Gemini helper. This module reads GEMINI_API_KEY from the
 * environment, so it must never be imported into a client component.
 */

export const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";

let client: GoogleGenAI | null = null;

export function getGemini(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      "GEMINI_API_KEY is not set. Add it to .env.local (see .env.local.example)."
    );
  }
  if (!client) {
    client = new GoogleGenAI({ apiKey });
  }
  return client;
}

/** Compact, factual summary of every published case study. */
function caseStudyDigest(): string {
  return caseOrder
    .map((slug) => {
      const c = getCaseStudy(slug);
      if (!c) return null;
      // A password-protected study: name and link only, never its contents.
      if (isLockedCase(slug)) {
        return [
          `## ${c.project} (password-protected case study)`,
          "Its details are private: only say that it is password protected.",
          `Link: /work/${c.slug}`,
        ].join("\n");
      }
      const meta = c.meta.map((m) => `${m.label}: ${m.value}`).join(" · ");
      const focus = c.focusAreas?.length
        ? `Focus: ${c.focusAreas.join(", ")}`
        : null;
      return [
        `## ${c.project} — ${c.title}`,
        meta,
        focus,
        c.lead ? `Summary: ${c.lead}` : null,
        `Link: /work/${c.slug}`,
      ]
        .filter(Boolean)
        .join("\n");
    })
    .filter(Boolean)
    .join("\n\n");
}

/** The résumé as plain text: roles, dates and highlights. */
function resumeDigest(): string {
  type Role = {
    company: string;
    title: string;
    dates?: string;
    context?: string;
    highlights: string[];
  };
  const role = (r: Role) =>
    [
      `## ${r.company} — ${r.title}${r.dates ? ` (${r.dates})` : ""}`,
      r.context,
      ...r.highlights.map((h) => `- ${h}`),
    ]
      .filter(Boolean)
      .join("\n");
  return [
    `Headline: ${resume.headline}`,
    `Summary: ${resume.summary}`,
    `Core expertise: ${resume.expertise.join(", ")}`,
    "",
    "# Experience",
    resume.experience.map(role).join("\n\n"),
    "",
    "# Ventures & consulting (founder and consulting work, concurrent with full-time roles)",
    resume.ventures.map(role).join("\n\n"),
    "",
    "# Tools",
    Object.entries(resume.tools)
      .map(([k, v]) => `${k}: ${v}`)
      .join("\n"),
    "",
    "# Education",
    resume.education.join("\n"),
  ].join("\n");
}

/**
 * Builds the system instruction that grounds the assistant in this portfolio.
 * It's assembled from the same data the site renders — bio, résumé, the
 * approach, the client list and the case studies — so the assistant can never
 * drift from what's actually published.
 */
export function buildSystemInstruction(): string {
  const bio = about.bio.join("\n\n");
  const approachText = approach
    .map((a) => `${a.n} ${a.title.replace(/\.$/, "")} — ${a.body}`)
    .join("\n");
  const clientList = clients.map((c) => c.name).join(", ");

  return [
    `You are the portfolio assistant for ${site.name}, an ${site.role} based in ${site.location}.`,
    `Your job is to help visitors understand ${site.name}'s work, process, and experience — and to help them get in touch.`,
    "",
    "Guidelines:",
    "- Be warm, concise, and specific. Aim for 2–4 sentences unless asked for detail.",
    "- Only answer using the information below. If you don't know, say so and point the visitor to the contact options.",
    "- When a project is relevant, name it and cite its /work/ link.",
    `- For work history, roles and dates, use the résumé below; the full PDF is at ${site.resume}.`,
    "- Never invent metrics, clients, employers, or facts that aren't provided here.",
    `- Availability: ${site.availability}. For direct contact, share the email ${site.email}.`,
    "",
    `About ${site.name}: ${site.description}`,
    "",
    "# Bio",
    bio,
    "",
    "# Résumé",
    resumeDigest(),
    "",
    "# How I work",
    approachText,
    "",
    "# Selected clients",
    clientList,
    "",
    "# Case studies",
    caseStudyDigest(),
  ].join("\n");
}
