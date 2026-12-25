"use client";

import { useEffect, useRef, type RefObject } from "react";
import Image from "next/image";
import { avatar } from "@/data/home";
import { BIRD_FRAME, birdAt } from "./heroBirdPath";
import styles from "./HeroAvatar.module.css";

/*
 * The sketch avatar with live eyes. The drawing's own pupils are painted out
 * (avatar-sketch-eyeless.png); the SVG on top draws new pupils and eyelids in
 * the drawing's 600×657 coordinates.
 *
 * - The pupils look toward the pointer while it is over the hero.
 * - While the hero video plays, they follow the bird instead, and he blinks
 *   once it has flown out of frame.
 * - He blinks every few seconds, now and then twice.
 * Reduced-motion visitors get the still drawing: no tracking, no blinking.
 */

const PAPER = "rgb(241 238 238)";
const INK = "rgb(62 60 62)";

/** Per eye: pupil centre and radii, the clip shape of the open eye (top edge
 *  follows the eyelid line), and the closed-lid curve used for blinking. */
const EYES = [
  {
    id: "l",
    cx: 270,
    cy: 169,
    rx: 9.5,
    ry: 11,
    clip: "M249 162 L255 160 L260 159 L270 158.5 L280 159.5 L284 162 C285 188 248 188 249 162 Z",
    lidTop: 150,
    closed: "M250 168 Q267 194 284 168",
  },
  {
    id: "r",
    cx: 335.5,
    cy: 162.5,
    rx: 9,
    ry: 11.5,
    clip: "M319 159 L324 154 L330 151.5 L340 151 L350 152 L357 153 C358 182 318 182 319 159 Z",
    lidTop: 143,
    closed: "M321 162 Q338 191 356 162",
  },
] as const;

/** How far the pupils may travel from rest, in drawing units. */
const MAX_X = 6;
const MAX_Y = 3;
/** Pointer distance (px) at which the pupils reach full travel. */
const FULL_TRAVEL_AT = 260;

type Props = {
  /** The hero section: pointer tracking is limited to it. */
  areaRef: RefObject<HTMLElement | null>;
  /** Optional video with the bird; the eyes follow it while it plays. */
  videoRef?: RefObject<HTMLVideoElement | null>;
  className?: string;
};

export default function HeroAvatar({ areaRef, videoRef, className }: Props) {
  const rootRef = useRef<HTMLSpanElement>(null);
  const pupilsRef = useRef<SVGGElement>(null);
  const lidsRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const area = areaRef.current;
    const pupils = pupilsRef.current;
    const lids = lidsRef.current;
    if (!root || !area || !pupils || !lids) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let pointer: { x: number; y: number } | null = null;
    const cur = { x: 0, y: 0 };
    let raf = 0;
    let visible = true;
    let birdWasOut = false;
    let blinkTimer = 0;
    const timers = new Set<number>();
    const later = (fn: () => void, ms: number) => {
      const id = window.setTimeout(() => {
        timers.delete(id);
        fn();
      }, ms);
      timers.add(id);
    };

    /* ---- blinking ---- */
    const blink = (twice = false) => {
      lids.dataset.closed = "true";
      later(() => {
        lids.dataset.closed = "false";
        if (twice) later(() => blink(false), 160);
      }, 110);
    };
    const scheduleBlink = () => {
      blinkTimer = window.setTimeout(() => {
        if (visible) blink(Math.random() < 0.2);
        scheduleBlink();
      }, 2800 + Math.random() * 3400);
    };
    scheduleBlink();

    /* ---- where to look ---- */
    const birdOnScreen = (): { x: number; y: number } | null => {
      const video = videoRef?.current;
      if (!video || video.paused) return null;
      const p = birdAt(video.currentTime);
      if (!p) return null;
      // Map frame coordinates through the video's object-fit: cover box.
      const box = video.getBoundingClientRect();
      const scale = Math.max(box.width / BIRD_FRAME.width, box.height / BIRD_FRAME.height);
      const w = BIRD_FRAME.width * scale;
      const h = BIRD_FRAME.height * scale;
      const [px, py] = getComputedStyle(video)
        .objectPosition.split(" ")
        .map((v) => (v.endsWith("%") ? parseFloat(v) / 100 : 0.5));
      return {
        x: box.left + (box.width - w) * px + p.x * w,
        y: box.top + (box.height - h) * py + p.y * h,
      };
    };

    const tick = () => {
      raf = 0;
      const bird = birdOnScreen();
      if (bird) birdWasOut = true;
      else if (birdWasOut) {
        // The bird has just left the frame: a beat, then a blink.
        birdWasOut = false;
        later(() => blink(false), 220);
      }
      const target = bird ?? pointer;

      let tx = 0;
      let ty = 0;
      if (target) {
        const r = root.getBoundingClientRect();
        // Aim from the point between the eyes (≈ 50.5% across, 25% down).
        const dx = target.x - (r.left + r.width * 0.506);
        const dy = target.y - (r.top + r.height * 0.25);
        const dist = Math.hypot(dx, dy) || 1;
        const reach = Math.min(1, dist / FULL_TRAVEL_AT);
        tx = (dx / dist) * reach * MAX_X;
        ty = (dy / dist) * reach * MAX_Y;
      }
      const ease = bird ? 0.22 : 0.12;
      cur.x += (tx - cur.x) * ease;
      cur.y += (ty - cur.y) * ease;
      pupils.setAttribute("transform", `translate(${cur.x.toFixed(2)} ${cur.y.toFixed(2)})`);

      const settled = Math.abs(tx - cur.x) < 0.02 && Math.abs(ty - cur.y) < 0.02;
      // Keep running while the bird flies; otherwise stop once settled.
      if (visible && (!settled || bird || !(videoRef?.current?.paused ?? true))) {
        raf = requestAnimationFrame(tick);
      }
    };
    const wake = () => {
      if (!raf && visible) raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      pointer = { x: e.clientX, y: e.clientY };
      wake();
    };
    const onLeave = () => {
      pointer = null;
      wake();
    };
    area.addEventListener("pointermove", onMove);
    area.addEventListener("pointerdown", onMove);
    area.addEventListener("pointerleave", onLeave);

    const video = videoRef?.current;
    video?.addEventListener("play", wake);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      wake();
    });
    io.observe(area);
    wake();

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(blinkTimer);
      timers.forEach((id) => window.clearTimeout(id));
      area.removeEventListener("pointermove", onMove);
      area.removeEventListener("pointerdown", onMove);
      area.removeEventListener("pointerleave", onLeave);
      video?.removeEventListener("play", wake);
      io.disconnect();
    };
  }, [areaRef, videoRef]);

  return (
    <span ref={rootRef} className={`${styles.root} ${className ?? ""}`}>
      <Image
        className={styles.img}
        src="/img/avatar-sketch-eyeless.png"
        alt=""
        width={avatar.width}
        height={avatar.height}
        sizes="(max-width: 720px) 160px, 28vw"
        priority
      />
      <svg
        className={styles.eyes}
        viewBox={`0 0 ${avatar.width} ${avatar.height}`}
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          {EYES.map((e) => (
            <clipPath key={e.id} id={`hero-eye-${e.id}`}>
              <path d={e.clip} />
            </clipPath>
          ))}
        </defs>
        <g ref={pupilsRef}>
          {EYES.map((e) => (
            <g key={e.id} clipPath={`url(#hero-eye-${e.id})`}>
              <ellipse cx={e.cx} cy={e.cy} rx={e.rx} ry={e.ry} fill={INK} />
              <circle cx={e.cx + 2} cy={e.cy - 8} r={2.6} fill={PAPER} />
            </g>
          ))}
        </g>
        <g ref={lidsRef} className={styles.lids} data-closed="false">
          {EYES.map((e) => (
            <g key={e.id} clipPath={`url(#hero-eye-${e.id})`}>
              <g className={styles.lid}>
                <path d={`${e.closed} L${e.cx + 30} ${e.lidTop} L${e.cx - 30} ${e.lidTop} Z`} fill={PAPER} />
                <path d={e.closed} fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
              </g>
            </g>
          ))}
        </g>
      </svg>
    </span>
  );
}
