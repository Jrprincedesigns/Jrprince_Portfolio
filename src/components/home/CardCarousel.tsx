"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./CardCarousel.module.css";

export interface CarouselCard {
  key: string;
  project: string;
  title?: string;
  description: string;
  band: string;
  image?: { src: string; width: number; height: number };
  stats?: { value: string; label: string }[];
  /** The first link covers the whole card; the rest sit beside it. */
  links: { label: string; href: string; external?: boolean }[];
}

/**
 * A titled, sideways-scrolling row of large project cards. The dashes above
 * the row show where you are and jump to a card; the row also scrolls with a
 * trackpad, touch, or by tabbing through each card's link.
 */
export default function CardCarousel({
  id,
  title,
  cards,
}: {
  id: string;
  title: string;
  cards: CarouselCard[];
}) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  // The active card is the one whose left edge is nearest the row's start.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => {
      const items = Array.from(track.children) as HTMLElement[];
      const x = track.scrollLeft;
      let best = 0;
      items.forEach((el, i) => {
        const d = Math.abs(el.offsetLeft - items[0].offsetLeft - x);
        const bestD = Math.abs(items[best].offsetLeft - items[0].offsetLeft - x);
        if (d < bestD) best = i;
      });
      // At the far end the last card can't reach the start; mark it active.
      if (x + track.clientWidth >= track.scrollWidth - 2) best = items.length - 1;
      setActive(best);
    };
    onScroll();
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, [cards.length]);

  const goTo = (i: number) => {
    const track = trackRef.current;
    const el = track?.children[i] as HTMLElement | undefined;
    if (!track || !el) return;
    const first = track.children[0] as HTMLElement;
    track.scrollTo({ left: el.offsetLeft - first.offsetLeft, behavior: "smooth" });
  };

  const headingId = `${id}-title`;

  return (
    <section id={id} className={styles.section} aria-labelledby={headingId}>
      <header className={styles.head}>
        <h2 id={headingId} className={styles.title}>
          {title}
        </h2>
        {cards.length > 1 && (
          <div className={styles.dashes} role="group" aria-label={`${title}: jump to project`}>
            {cards.map((c, i) => (
              <button
                key={c.key}
                type="button"
                className={styles.dash}
                aria-current={i === active ? "true" : undefined}
                aria-label={`${c.project} (${i + 1} of ${cards.length})`}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
        )}
      </header>

      <ul ref={trackRef} className={styles.track}>
        {cards.map((c, i) => {
          const [main, ...extra] = c.links;
          return (
            <li key={c.key} className={styles.item}>
              <article
                className={styles.card}
                style={{ "--band": c.band } as React.CSSProperties}
                aria-labelledby={`${id}-card-${i}`}
              >
                <header className={styles.cardHead}>
                  <h3 id={`${id}-card-${i}`} className={styles.cardTitle}>
                    <span>{c.project}</span>
                    {c.title && <span className={styles.cardSub}>{c.title}</span>}
                  </h3>
                  {main && (
                    <CardLink link={main} className={`${styles.pill} ${styles.cover}`} />
                  )}
                </header>

                {c.image && (
                  <div className={styles.visual}>
                    <Image
                      src={c.image.src}
                      alt=""
                      width={c.image.width}
                      height={c.image.height}
                      sizes="(max-width: 720px) 86vw, 46rem"
                      className={styles.img}
                    />
                  </div>
                )}

                <p className={styles.desc}>{c.description}</p>

                {c.stats && c.stats.length > 0 && (
                  <dl className={styles.stats}>
                    {c.stats.map((s) => (
                      <div key={s.value + s.label} className={styles.stat}>
                        <dt className={styles.statLabel}>{s.label}</dt>
                        <dd className={styles.statValue}>{s.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}

                {extra.length > 0 && (
                  <div className={styles.extra}>
                    {extra.map((l) => (
                      <CardLink key={l.href} link={l} className={styles.pill} />
                    ))}
                  </div>
                )}
              </article>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function CardLink({
  link,
  className,
}: {
  link: CarouselCard["links"][number];
  className: string;
}) {
  if (link.external) {
    return (
      <a href={link.href} className={className} target="_blank" rel="noopener noreferrer">
        {link.label} <span aria-hidden="true">↗</span>
      </a>
    );
  }
  return (
    <Link href={link.href} className={className}>
      {link.label}
    </Link>
  );
}
