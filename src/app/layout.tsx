import type { Metadata, Viewport } from "next";
import { Inter, Bebas_Neue, Newsreader, Oswald } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { site } from "@/data/site";
import Nav from "@/components/Nav/Nav";
import VisitPing from "@/components/VisitPing";
import SessionTracker from "@/components/analytics/SessionTracker";
import Clarity from "@/components/analytics/Clarity";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

/** Bebas Neue — condensed display face, used only in case-study mock art. */
const bebas = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas",
  display: "swap",
});

/** Newsreader — display serif for the home page's name and result figures. */
const serif = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-serif",
  display: "swap",
});

/** Oswald — condensed display face for the home hero headline. */
const oswald = Oswald({
  subsets: ["latin"],
  weight: ["200", "500"],
  variable: "--font-condensed",
  display: "swap",
});

/** Satoshi (self-hosted) — the site's body/UI typeface. */
const satoshi = localFont({
  variable: "--font-satoshi",
  display: "swap",
  src: [
    { path: "../fonts/Satoshi-300.woff2", weight: "300", style: "normal" },
    { path: "../fonts/Satoshi-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/Satoshi-500.woff2", weight: "500", style: "normal" },
    { path: "../fonts/Satoshi-700.woff2", weight: "700", style: "normal" },
    { path: "../fonts/Satoshi-900.woff2", weight: "900", style: "normal" },
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  openGraph: {
    title: `${site.name} — ${site.role}`,
    description: site.description,
    url: site.url,
    siteName: site.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.role}`,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${satoshi.variable} ${inter.variable} ${bebas.variable} ${serif.variable} ${oswald.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Nav />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Analytics />
        <VisitPing />
        <SessionTracker />
        <Clarity />
      </body>
    </html>
  );
}
