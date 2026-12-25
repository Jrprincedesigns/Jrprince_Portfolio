"use client";

import { useRef } from "react";
import HeroArt from "./HeroArt";
import HeroAvatar from "./HeroAvatar";
import HeroHorizon from "./HeroHorizon";
import styles from "./HomeHero.module.css";

/**
 * Home hero, per the Figma "Hero" frame: a deep green page with one centred
 * column — the sketch avatar, the name, the "Let's build something worth
 * using" headline in condensed capitals, and the role line — framed by a
 * line-art illustration that draws itself in (see HeroArt).
 *
 * The avatar's eyes follow the cursor anywhere in the hero and blink now and
 * then (see HeroAvatar). As the visitor scrolls, a soft hill rises and hands
 * the hero over to the white work section (see HeroHorizon).
 */
export default function HomeHero() {
  const heroRef = useRef<HTMLElement>(null);

  return (
    <section ref={heroRef} id="top" className={styles.hero} aria-labelledby="hero-name">
      <div className={styles.inner}>
        <div className={styles.mark}>
          <HeroArt />
          <HeroAvatar className={styles.avatar} areaRef={heroRef} />
        </div>
        <h1 id="hero-name" className={styles.name}>
          Lennox Prince
        </h1>
        <p className={styles.headline}>
          <span className={styles.big}>Let’s build</span>
          <span className={styles.mid}>
            <span className={styles.thin}>Something</span> Worth
          </span>
          <span className={styles.big}>Using</span>
        </p>
        <p className={styles.role}>Co-Founder &amp; AI Product Engineer</p>
      </div>

      <HeroHorizon heroRef={heroRef} />
    </section>
  );
}
