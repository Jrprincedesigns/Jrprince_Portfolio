"use client";

import { useEffect, useRef, type RefObject } from "react";
import styles from "./HeroHorizon.module.css";

/*
 * The rising horizon at the foot of the hero. Three blurred domes (the
 * hero's green lifted twice, then the page white) lie tilted back in
 * 3D; as the visitor scrolls, they stand up and stretch, so a soft hill of
 * colour rises and carries the hero into the white work section below.
 *
 * The tilt follows scroll with a little easing so it glides rather than
 * stepping. Reduced-motion visitors get no horizon movement.
 */

/** Tilt and drop when the page is at the top (the hill lies almost flat,
 *  just below the fold), and the stretch it grows by as it stands up. */
const START_TILT = 84;
const START_DROP = 30; // % of the horizon's height
const MAX_STRETCH = 0.14;
/** Fraction of the hero's height scrolled when the horizon is fully up. */
const FULL_AT = 1;

export default function HeroHorizon({ heroRef }: { heroRef: RefObject<HTMLElement | null> }) {
  const domeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const dome = domeRef.current;
    if (!hero || !dome) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cur = 0;
    let raf = 0;

    const target = () => {
      const rect = hero.getBoundingClientRect();
      const scrolled = -rect.top / (rect.height * FULL_AT);
      return Math.min(1, Math.max(0, scrolled));
    };

    const apply = (p: number) => {
      // Ease out so the hill rises quickly at first, then settles.
      const e = 1 - Math.pow(1 - p, 2);
      const tilt = START_TILT * (1 - e);
      const stretch = 1 + MAX_STRETCH * e;
      const drop = START_DROP * (1 - e);
      dome.style.transform = `translateY(${drop.toFixed(2)}%) scaleY(${stretch.toFixed(4)}) rotateX(${tilt.toFixed(3)}deg)`;
    };

    const tick = () => {
      raf = 0;
      const t = target();
      cur += (t - cur) * 0.14;
      if (Math.abs(t - cur) < 0.0005) cur = t;
      apply(cur);
      if (cur !== t) raf = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    cur = target();
    apply(cur);
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
    };
  }, [heroRef]);

  return (
    <div className={styles.horizon} aria-hidden="true">
      <div className={styles.stage}>
        <div ref={domeRef} className={styles.dome}>
          <span className={`${styles.layer} ${styles.clay}`} />
          <span className={`${styles.layer} ${styles.sand}`} />
          <span className={`${styles.layer} ${styles.page}`} />
        </div>
      </div>
    </div>
  );
}
