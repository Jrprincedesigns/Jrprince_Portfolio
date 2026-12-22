"use client";

import { useEffect, useRef } from "react";
import { site } from "@/data/site";
import styles from "./HomeHero.module.css";

/** How long the poster holds before the bird scene starts. */
const POSTER_HOLD_MS = 1000;

/**
 * Home hero: the terracotta studio scene, with the name split across the open
 * space to the right of the figure and a short bio between the two halves.
 *
 * The video plays once, muted, after a short hold on the poster (which is its
 * exact opening frame), then rests on its final frame. Reduced-motion
 * visitors get the poster only. All copy is real HTML, visible from the start.
 */
export default function HomeHero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;
    const t = window.setTimeout(() => {
      // Autoplay can be refused (e.g. low-power mode); the poster then stays.
      video.play().catch(() => {});
    }, POSTER_HOLD_MS);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-name">
      <div className={styles.media} aria-hidden="true">
        <video
          ref={videoRef}
          className={styles.video}
          poster="/video/hero-poster.jpg"
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          tabIndex={-1}
        >
          <source src="/video/hero.mp4" type="video/mp4" />
        </video>
      </div>

      <div className={styles.copy}>
        <h1 id="hero-name" className={styles.name}>
          <span className={styles.first}>Lenx</span>{" "}
          <span className={styles.last}>Prince</span>
        </h1>

        <div className={styles.bio}>
          <p className={styles.tagline}>{site.tagline}</p>
          <p className={styles.statement}>{site.positioning}</p>
          <p className={styles.meta}>
            {site.role} · {site.location}
          </p>
          <div className={styles.actions}>
            <span className={styles.open}>
              <span className={styles.dot} aria-hidden="true" />
              Open to work
            </span>
            <a className={styles.pill} href={`mailto:${site.email}`} data-cta="Email me">
              Email me
            </a>
          </div>
          <a className={styles.down} href="#work">
            View selected work <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}
