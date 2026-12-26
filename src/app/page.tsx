import HomeHero from "@/components/home/HomeHero";
import CardCarousel, {
  type CarouselCard,
} from "@/components/home/CardCarousel";
import AboutMe from "@/components/home/AboutMe";
import HomeDock, { type DockLink } from "@/components/home/HomeDock";
import HomeFooter from "@/components/home/HomeFooter";
import PageArt from "@/components/home/PageArt";
import { caseStudies, sideProjects } from "@/data/home";
import { isLockedCase } from "@/data/lockedCases";

/**
 * LENXPRINCE DESIGN — home. One screen of hero (the terracotta studio scene
 * with the name split across it), then the work straight away as a sideways
 * row of cards, then side projects (once there are any) and about. The footer
 * is the contact section. A floating pill nav at the bottom jumps between
 * sections and opens the portfolio chat.
 */
const workCards: CarouselCard[] = caseStudies.map((cs) => ({
  key: cs.slug,
  project: cs.project,
  title: [cs.title, cs.titleHighlight].filter(Boolean).join(" "),
  description: cs.description,
  band: cs.band,
  image: cs.cardImage,
  stats: cs.cardStats,
  links: [{ label: "Read case study", href: `/work/${cs.slug}` }],
}));

const sideCards: CarouselCard[] = sideProjects.length
  ? [
      ...sideProjects.map((p) => ({
        key: p.name,
        project: p.name,
        title: p.title,
        description: p.description,
        band: p.band,
        image: p.image,
        stats: p.stats,
        links: p.links.map((l) => ({
          ...l,
          external: l.href.startsWith("http"),
        })),
        locked: p.links
          .map((l) => l.href.match(/^\/work\/([^/?#]+)/)?.[1])
          .find((slug) => slug && isLockedCase(slug)),
      })),
      {
        key: "coming-soon",
        project: "More projects coming soon",
        description: "More side projects are on the way.",
        band: "transparent",
        links: [],
        placeholder: true,
      },
    ]
  : [];

const dockLinks: DockLink[] = [
  { id: "work", label: "Selected work" },
  ...(sideCards.length
    ? [{ id: "side-projects", label: "Side projects" }]
    : []),
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <PageArt>
        <CardCarousel id="work" title="Selected work" cards={workCards} />
        {sideCards.length > 0 && (
          <CardCarousel
            id="side-projects"
            title="Side projects"
            cards={sideCards}
          />
        )}
        <AboutMe />
      </PageArt>
      <HomeFooter />
      <HomeDock links={dockLinks} />
    </>
  );
}
