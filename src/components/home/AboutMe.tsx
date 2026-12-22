"use client";

import { useState } from "react";
import Image from "next/image";
import { about } from "@/data/home";
import { site } from "@/data/site";
import styles from "./AboutMe.module.css";

type View = "full" | "tldr";

/** "About me": the full bio, or a short TL;DR of the same facts. */
export default function AboutMe() {
  const [view, setView] = useState<View>("full");

  return (
    <section id="about" className={styles.section} aria-labelledby="about-title">
      <div className={styles.inner}>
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

          {view === "full" ? (
            <div className={styles.bio}>
              {about.bio.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          ) : (
            <dl className={styles.tldr}>
              {about.tldr.map((row) => (
                <div key={row.label} className={styles.row}>
                  <dt>{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
          )}

          <p className={styles.cta}>
            <strong>{site.availability}.</strong>{" "}
            <a href={`mailto:${site.email}`}>Email me</a> or{" "}
            <a href={site.resume} target="_blank" rel="noopener" data-cta="Résumé">
              read my résumé
            </a>
            .
          </p>
        </div>

        <figure className={styles.portrait}>
          <Image
            src={about.portrait.src}
            alt={`Portrait of ${site.fullName}`}
            width={about.portrait.width}
            height={about.portrait.height}
            sizes="(max-width: 900px) 92vw, 40vw"
            className={styles.img}
          />
        </figure>
      </div>
    </section>
  );
}
