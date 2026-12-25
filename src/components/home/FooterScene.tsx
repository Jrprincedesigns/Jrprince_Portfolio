"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./FooterScene.module.css";

/*
 * The painted world at the foot of the home page: a gouache landscape where
 * the pencil-drawn Lennox walks in from the left and out on the right, on a
 * seamless loop. The footer card sits on the meadow in front of him.
 *
 * The painting is a sharp still image; only the walker is video, cut out of
 * the generated 4K clips with a transparent background and laid over the
 * strip of the painting he walks through. That keeps both crisp on large
 * screens. Transparent video needs VP9
 * WebM in Chrome and Firefox, and HEVC with alpha in Safari (and every iOS
 * browser, which all run on WebKit).
 *
 * As the footer scrolls into view the scene rises and settles from a slight
 * zoom, and a soft white hill hanging from the page above tilts back and
 * lifts away: the hero's rising horizon in reverse, so the page closes the
 * way it opens. The walker only loads once the footer is close, and only
 * plays while it is on screen.
 *
 * Reduced-motion visitors get a still of him on the path (pure CSS swap, so
 * server and client markup match) and no scroll movement.
 */

/** How far below its resting place the scene starts, as % of its height,
 *  and how much larger it starts. */
const START_DROP = 14;
const START_ZOOM = 0.1;
/** The white hill hanging over the top of the scene: how far it tilts back
 *  and lifts once it has sunk away, and how much it is stretched at first. */
const END_TILT = 84;
const END_LIFT = 30; // % of the hill's height
const START_STRETCH = 0.14;

/** WebKit can't show VP9 transparency, so it gets the HEVC-with-alpha file. */
function walkerSrc() {
  const ua = navigator.userAgent;
  const iOS =
    /iPhone|iPad|iPod/.test(ua) ||
    (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const safari =
    /Safari\//.test(ua) && !/Chrome|Chromium|Edg|OPR|Firefox/.test(ua);
  return iOS || safari
    ? "/video/footer-walker.mov"
    : "/video/footer-walker.webm";
}

export default function FooterScene({
  id,
  children,
}: {
  id?: string;
  children: ReactNode;
}) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);
  const domeRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Load and play the loop only while the footer is near or on screen.
  useEffect(() => {
    const scene = sceneRef.current;
    const video = videoRef.current;
    if (!scene || !video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!video.getAttribute("src")) video.src = walkerSrc();
          // Autoplay can be refused (e.g. low-power mode); the scene stays still.
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(scene);
    return () => io.disconnect();
  }, []);

  // Rise and settle as the footer scrolls in.
  useEffect(() => {
    const scene = sceneRef.current;
    const layer = layerRef.current;
    const dome = domeRef.current;
    if (!scene || !layer || !dome) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cur = 0;
    let raf = 0;

    const target = () => {
      const rect = scene.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the scene's top touches the bottom of the screen, 1 once the
      // scene has risen most of the way up (or reached the page bottom).
      const travel = Math.min(vh * 0.85, rect.height);
      return Math.min(1, Math.max(0, (vh - rect.top) / travel));
    };

    const apply = (p: number) => {
      const e = 1 - Math.pow(1 - p, 3);
      const drop = START_DROP * (1 - e);
      const zoom = 1 + START_ZOOM * (1 - e);
      layer.style.transform = `translateY(${drop.toFixed(2)}%) scale(${zoom.toFixed(4)})`;
      // The hero's horizon in reverse: the hill hangs down from the white
      // page, then tilts back and lifts away as the painting settles.
      // It lingers while the top of the painting comes into view, then sinks
      // away over the rest of the scroll.
      const t = Math.min(1, Math.max(0, (p - 0.15) / 0.85));
      const h = t * t * (3 - 2 * t);
      const tilt = END_TILT * h;
      const lift = END_LIFT * h;
      const stretch = 1 + START_STRETCH * (1 - h);
      dome.style.transform = `translateY(${(-lift).toFixed(2)}%) scaleY(${stretch.toFixed(4)}) rotateX(${(-tilt).toFixed(3)}deg)`;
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
  }, []);

  return (
    <footer id={id} className={styles.footer}>
      <div className={styles.sky} aria-hidden="true" />
      <div className={styles.horizon} aria-hidden="true">
        <div className={styles.stage}>
          <div ref={domeRef} className={styles.dome}>
            <span className={`${styles.hill} ${styles.haze}`} />
            <span className={`${styles.hill} ${styles.mist}`} />
            <span className={`${styles.hill} ${styles.page}`} />
          </div>
        </div>
      </div>
      <div ref={sceneRef} className={styles.scene}>
        <div className={styles.frame} aria-hidden="true">
          <div ref={layerRef} className={styles.layer}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className={styles.scenery}
              src="/video/footer-scene.webp"
              srcSet="/video/footer-scene-1600.webp 1600w, /video/footer-scene.webp 2752w"
              sizes="100vw"
              alt=""
              loading="lazy"
              decoding="async"
            />
            <video
              ref={videoRef}
              className={styles.walker}
              muted
              loop
              playsInline
              preload="none"
              disablePictureInPicture
              tabIndex={-1}
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className={styles.still}
              src="/video/footer-still.webp"
              srcSet="/video/footer-still-1600.webp 1600w, /video/footer-still.webp 2752w"
              sizes="100vw"
              alt=""
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
        <div className={styles.cardWrap}>{children}</div>
      </div>
      <div className={styles.ground} aria-hidden="true" />
    </footer>
  );
}
