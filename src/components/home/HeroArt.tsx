"use client";

import { useEffect, useRef } from "react";
import { HERO_ART } from "./heroArtPaths";
import styles from "./HeroArt.module.css";

/** How much of the drawing appears on load, before any scrolling. */
const ON_LOAD = 0.35;
/** Share of the hero's height to scroll for the drawing to finish. */
const SCROLL_SPAN = 0.45;

/*
 * The hero's line-art frame: an original folk-deco illustration (arched
 * windows with moon and sun, a crowned medallion around the avatar, banded
 * borders that wrap the headline, laurels, vines, a pencil-and-compass and a
 * Texas star, the hero bird on a branch).
 *
 * It grows outward from the avatar. On load the lines nearest him draw in
 * (the medallion, the crown, the start of the bands), and scrolling draws the
 * rest, finishing once the hero is a little under half scrolled away;
 * scrolling back up undraws it again. With reduced motion it is drawn in full.
 *
 * It is placed against the avatar, so the medallion always rings him; the
 * rest is laid out around the headline's footprint in the Figma frame.
 */
export default function HeroArt() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    const hero = svg?.closest("section");
    if (!svg || !hero) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      svg.style.setProperty("--p", "1");
      return;
    }

    let base = 0;
    let frame = 0;
    const render = () => {
      frame = 0;
      const span = hero.offsetHeight * SCROLL_SPAN;
      const s = Math.min(1, Math.max(0, window.scrollY / span));
      svg.style.setProperty("--p", (base + (1 - base) * s).toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };

    // Load: ease the first part of the drawing in over 1.6s.
    const start = performance.now();
    let intro = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start - 200) / 1600);
      const e = t <= 0 ? 0 : 1 - Math.pow(1 - t, 3);
      base = ON_LOAD * e;
      render();
      if (t < 1) intro = requestAnimationFrame(tick);
    };
    intro = requestAnimationFrame(tick);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(intro);
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <svg
      ref={svgRef}
      className={styles.art}
      viewBox="0 0 1440 792"
      aria-hidden="true"
      focusable="false"
    >
      {HERO_ART.map(([d, t], i) => (
        <path key={i} d={d} pathLength={1} style={{ ["--t" as string]: t }} />
      ))}
    </svg>
  );
}
