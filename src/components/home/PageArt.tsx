"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { buildPageArt, type Stroke } from "./pageArtPaths";
import styles from "./PageArt.module.css";

/**
 * Wraps the white sections of the home page in line art drawn in the hero's
 * green: vine rails down both margins and a divider between sections. The art
 * grows as the visitor scrolls — each line draws as a reveal line just above
 * the bottom of the screen passes it, and undraws if they scroll back up.
 *
 * The drawing is rebuilt to the measured size of the area, so it fits any
 * width; below ~1100px wide the margins are too narrow and only the dividers
 * show. With reduced motion it is drawn in full.
 */
export default function PageArt({ children }: { children: ReactNode }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [art, setArt] = useState<{
    w: number;
    h: number;
    strokes: Stroke[];
  } | null>(null);

  // Measure the area and the section boundaries, then build the drawing.
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    let timer = 0;
    const build = () => {
      const w = wrap.clientWidth;
      const h = wrap.clientHeight;
      const top = wrap.getBoundingClientRect().top;
      const kids = Array.from(wrap.children).filter(
        (el) => el.tagName !== "svg",
      ) as HTMLElement[];
      // A divider where each section meets the next.
      const dividers = kids
        .slice(1)
        .map((el) => Math.round(el.getBoundingClientRect().top - top));
      setArt({ w, h, strokes: buildPageArt(w, h, dividers).strokes });
    };
    build();
    const ro = new ResizeObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(build, 150);
    });
    ro.observe(wrap);
    return () => {
      ro.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  // Move the reveal line with the scroll.
  useEffect(() => {
    const wrap = wrapRef.current;
    const svg = svgRef.current;
    if (!wrap || !svg || !art) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      svg.style.setProperty("--y", "1000000");
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.innerHeight * 0.85 - wrap.getBoundingClientRect().top;
      svg.style.setProperty("--y", String(Math.round(y)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [art]);

  return (
    <div ref={wrapRef} className={styles.wrap}>
      {art && (
        <svg
          ref={svgRef}
          className={styles.art}
          width={art.w}
          height={art.h}
          viewBox={`0 0 ${art.w} ${art.h}`}
          aria-hidden="true"
          focusable="false"
        >
          {art.strokes.map((s, i) => (
            <path
              key={i}
              d={s.d}
              pathLength={1}
              style={{ ["--a" as string]: s.a, ["--l" as string]: s.b - s.a }}
            />
          ))}
        </svg>
      )}
      {children}
    </div>
  );
}
