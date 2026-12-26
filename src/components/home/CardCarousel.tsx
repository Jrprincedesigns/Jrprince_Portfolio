"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import CaseLock, { unlockedFlag } from "@/components/CaseLock";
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
  /** A quiet dashed "coming soon" card: no link, no image. */
  placeholder?: boolean;
  /** Slug of a password-protected case study this card leads to. */
  locked?: string;
}

/**
 * A titled, sideways-scrolling row of large project cards. So it's clear there
 * are more cards than the one in view: a "1 / 5" count and dashes above the
 * row, round arrow buttons on its edges (mouse screens), a "Swipe" hint (touch
 * screens), and a small nudge of the row the first time it scrolls into view.
 * The row also scrolls with a trackpad, touch, or by tabbing through each
 * card's link.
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
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  // Locked cards this browser has already unlocked, and the one whose
  // password field was opened from its Unlock pill.
  const [unlocked, setUnlocked] = useState<Record<string, boolean>>({});
  const [openLock, setOpenLock] = useState<string | null>(null);

  useEffect(() => {
    const found: Record<string, boolean> = {};
    for (const c of cards) {
      if (!c.locked) continue;
      try {
        if (localStorage.getItem(unlockedFlag(c.locked))) found[c.locked] = true;
      } catch {}
    }
    setUnlocked(found);
  }, [cards]);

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
        const bestD = Math.abs(
          items[best].offsetLeft - items[0].offsetLeft - x,
        );
        if (d < bestD) best = i;
      });
      // At the far end the last card can't reach the start; mark it active.
      const end = x + track.clientWidth >= track.scrollWidth - 2;
      if (end) best = items.length - 1;
      setActive(best);
      setAtStart(x <= 2);
      setAtEnd(end);
    };
    onScroll();
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, [cards.length]);

  // The first time the row comes into view, slide it a little way and back,
  // so it reads as something that moves sideways.
  useEffect(() => {
    const track = trackRef.current;
    if (!track || cards.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timers: number[] = [];
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        timers.push(
          window.setTimeout(() => {
            if (track.scrollLeft > 2) return;
            track.style.scrollSnapType = "none";
            track.scrollTo({ left: 96, behavior: "smooth" });
            timers.push(
              window.setTimeout(() => {
                track.scrollTo({ left: 0, behavior: "smooth" });
                timers.push(
                  window.setTimeout(
                    () => (track.style.scrollSnapType = ""),
                    600,
                  ),
                );
              }, 520),
            );
          }, 450),
        );
      },
      { threshold: 0.5 },
    );
    io.observe(track);
    const stop = () => {
      timers.forEach(clearTimeout);
      timers = [];
      track.style.scrollSnapType = "";
    };
    track.addEventListener("pointerdown", stop, { once: true });
    return () => {
      io.disconnect();
      stop();
    };
  }, [cards.length]);

  const step = (dir: 1 | -1) =>
    goTo(Math.max(0, Math.min(cards.length - 1, active + dir)));

  const goTo = (i: number) => {
    const track = trackRef.current;
    const el = track?.children[i] as HTMLElement | undefined;
    if (!track || !el) return;
    const first = track.children[0] as HTMLElement;
    track.scrollTo({
      left: el.offsetLeft - first.offsetLeft,
      behavior: "smooth",
    });
  };

  const headingId = `${id}-title`;

  return (
    <section id={id} className={styles.section} aria-labelledby={headingId}>
      <header className={styles.head}>
        <h2 id={headingId} className={styles.title}>
          {title}
        </h2>
        {cards.length > 1 && (
          <div className={styles.nav}>
            <p className={styles.count} aria-hidden="true">
              <span className={styles.countNow}>{active + 1}</span> /{" "}
              {cards.length}
              <span className={styles.swipe}>
                Swipe <span aria-hidden="true">→</span>
              </span>
            </p>
            <div
              className={styles.dashes}
              role="group"
              aria-label={`${title}: jump to project`}
            >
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
          </div>
        )}
      </header>

      <div className={styles.viewport}>
        {cards.length > 1 && (
          <>
            <button
              type="button"
              className={`${styles.edge} ${styles.edgePrev}`}
              data-hidden={atStart}
              tabIndex={-1}
              aria-hidden="true"
              onClick={() => step(-1)}
            >
              <svg viewBox="0 0 20 20" width="18" height="18">
                <path
                  d="M12 4.5L6.5 10l5.5 5.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              type="button"
              className={`${styles.edge} ${styles.edgeNext}`}
              data-hidden={atEnd}
              tabIndex={-1}
              aria-hidden="true"
              onClick={() => step(1)}
            >
              <svg viewBox="0 0 20 20" width="18" height="18">
                <path
                  d="M8 4.5l5.5 5.5L8 15.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </>
        )}
        <ul ref={trackRef} className={styles.track}>
          {cards.map((c, i) => {
            const [main, ...extra] = c.links;
            if (c.placeholder) {
              return (
                <li key={c.key} className={styles.item}>
                  <article
                    className={`${styles.card} ${styles.placeholder}`}
                    aria-labelledby={`${id}-card-${i}`}
                  >
                    <span className={styles.placeholderMark} aria-hidden="true">
                      +
                    </span>
                    <h3 id={`${id}-card-${i}`} className={styles.placeholderTitle}>
                      {c.project}
                    </h3>
                    <p className={styles.placeholderText}>{c.description}</p>
                  </article>
                </li>
              );
            }
            const isLocked = !!c.locked && !unlocked[c.locked];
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
                      {c.title && (
                        <span className={styles.cardSub}>{c.title}</span>
                      )}
                    </h3>
                    {isLocked ? (
                      <button
                        type="button"
                        className={`${styles.pill} ${styles.lockPill}`}
                        onClick={() => setOpenLock(c.key)}
                      >
                        <svg viewBox="0 0 20 20" width="14" height="14" aria-hidden="true">
                          <rect x="4" y="9" width="12" height="8.5" rx="2" fill="none" stroke="currentColor" strokeWidth="1.7" />
                          <path d="M6.75 9V6.5a3.25 3.25 0 0 1 6.5 0V9" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                        </svg>
                        Unlock case study
                      </button>
                    ) : (
                      main && (
                        <CardLink
                          link={main}
                          className={`${styles.pill} ${styles.cover}`}
                        />
                      )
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
                        <CardLink
                          key={l.href}
                          link={l}
                          className={styles.pill}
                        />
                      ))}
                    </div>
                  )}

                  {isLocked && (
                    <CaseLock
                      slug={c.locked!}
                      project={c.project}
                      variant="card"
                      open={openLock === c.key}
                      onClose={() => setOpenLock(null)}
                    />
                  )}
                </article>
              </li>
            );
          })}
        </ul>
      </div>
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
      <a
        href={link.href}
        className={className}
        target="_blank"
        rel="noopener noreferrer"
      >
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
