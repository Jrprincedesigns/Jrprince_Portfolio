"use client";

import { useEffect, useRef, useState } from "react";
import { about } from "@/data/home";
import AboutAvatar from "./AboutAvatar";
import { site } from "@/data/site";
import styles from "./AboutMe.module.css";

type View = "full" | "tldr";

/**
 * "About me": the standing sketch of Lennox on a pencil ground line, then the
 * full bio or a short TL;DR of the same facts. Both versions stay in the
 * page, stacked, with only the chosen one visible. The box around them
 * eases to the chosen one's height, so switching neither jumps nor leaves
 * a gap (on phones the bio is far longer than the TL;DR).
 */
export default function AboutMe() {
  const [view, setView] = useState<View>("full");
  const viewsRef = useRef<HTMLDivElement>(null);
  const bioRef = useRef<HTMLDivElement>(null);
  const tldrRef = useRef<HTMLDListElement>(null);

  // Keep the box at the shown version's height, including when the width
  // changes and the text rewraps.
  useEffect(() => {
    const box = viewsRef.current;
    const shown = view === "full" ? bioRef.current : tldrRef.current;
    if (!box || !shown) return;
    const fit = () => {
      box.style.height = `${shown.offsetHeight}px`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(shown);
    return () => ro.disconnect();
  }, [view]);

  return (
    <section
      id="about"
      className={styles.section}
      aria-labelledby="about-title"
    >
      <div className={styles.inner}>
        <figure className={styles.figure}>
          <AboutAvatar className={styles.avatar} />
          {/* The ground he stands on, in the page's line-art green. */}
          <svg
            className={styles.ground}
            viewBox="0 0 200 12"
            aria-hidden="true"
          >
            <path d="M20 4H180" />
            <path d="M4 4H12M188 4H196" />
            <path d="M46 9H84M116 9H154" />
          </svg>
        </figure>
        <div className={styles.text}>
          <header className={styles.head}>
            <h2 id="about-title" className={styles.title}>
              About me
            </h2>
            <div className={styles.toggle} role="group" aria-label="Bio length">
              {(
                [
                  ["full", "Full bio"],
                  ["tldr", "TL;DR"],
                ] as const
              ).map(([v, label]) => (
                <button
                  key={v}
                  type="button"
                  className={styles.option}
                  aria-pressed={view === v}
                  onClick={() => setView(v)}
                >
                  {label}
                </button>
              ))}
            </div>
          </header>

          <p className={styles.headline}>{about.headline}</p>

          <div ref={viewsRef} className={styles.views}>
            <div
              ref={bioRef}
              className={styles.bio}
              data-active={view === "full"}
            >
              {about.bio.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <dl
              ref={tldrRef}
              className={styles.tldr}
              data-active={view === "tldr"}
            >
              {about.tldr.map((row) => (
                <div key={row.label} className={styles.row}>
                  <dt>{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <p className={styles.cta}>
            <strong>{site.availability}.</strong>{" "}
            <a href={`mailto:${site.email}`}>Email me</a> or{" "}
            <a
              href={site.resume}
              target="_blank"
              rel="noopener"
              data-cta="Résumé"
            >
              read my résumé
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
