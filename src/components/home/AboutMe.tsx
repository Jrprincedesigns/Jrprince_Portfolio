"use client";

import { useState } from "react";
import { about } from "@/data/home";
import AboutAvatar from "./AboutAvatar";
import { site } from "@/data/site";
import styles from "./AboutMe.module.css";

type View = "full" | "tldr";

/**
 * "About me": the standing sketch of Lennox on a pencil ground line, then the
 * full bio or a short TL;DR of the same facts. Both versions
 * sit in the same grid cell and only the chosen one is visible, so the
 * section keeps the taller one's height and nothing below it jumps when the
 * visitor switches.
 */
export default function AboutMe() {
  const [view, setView] = useState<View>("full");

  return (
    <section id="about" className={styles.section} aria-labelledby="about-title">
      <div className={styles.inner}>
        <figure className={styles.figure}>
          <AboutAvatar className={styles.avatar} />
          {/* The ground he stands on, in the page's line-art green. */}
          <svg className={styles.ground} viewBox="0 0 200 12" aria-hidden="true">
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

          <div className={styles.views}>
            <div className={styles.bio} data-active={view === "full"}>
              {about.bio.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <dl className={styles.tldr} data-active={view === "tldr"}>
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
            <a href={site.resume} target="_blank" rel="noopener" data-cta="Résumé">
              read my résumé
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
