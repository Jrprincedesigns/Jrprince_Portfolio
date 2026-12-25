"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { avatarStanding } from "@/data/home";
import styles from "./AboutAvatar.module.css";

/*
 * The standing sketch in "About me", with live eyes and a wave.
 *
 * - The drawing's own pupils are painted out of every layer; the SVG on top
 *   redraws the eyelid lines and pupils, which look toward the pointer
 *   anywhere on the page. He blinks every few seconds.
 * - Hovering him swaps the hands-in-pockets drawing for the waving pose and
 *   rocks the raised hand from the wrist. The hand goes back in his pocket
 *   when the pointer leaves.
 * Reduced-motion visitors get still eyes and the wave pose without rocking.
 */

const INK = "rgb(66 66 66)";

/** The eye coordinates below were measured on a 420-wide crop; the layers'
 *  canvas is wider (room for the raised hand), so they shift right by this. */
const EYE_SHIFT = 98.43;

const EYES = [
  {
    id: "l",
    cx: 169.2,
    cy: 173.9,
    lid: "M137.5 170 Q150 160 162 159.5 Q172 159.5 181 165",
    clip: "M137.5 170 Q150 160 162 159.5 Q172 159.5 181 165 L184 194 L134 194 Z",
    closed: "M139 172 Q160 182 181 170",
  },
  {
    id: "r",
    cx: 235.9,
    cy: 171.4,
    lid: "M221 164 Q238 152 252 155 Q262 158 266 164",
    clip: "M221 164 Q238 152 252 155 Q262 158 266 164 L268 192 L219 192 Z",
    closed: "M222 168 Q244 179 265 166",
  },
] as const;

/** How far the pupils may travel from rest, in drawing units. */
const MAX_X = 8;
const MAX_Y = 2.5;
/** Pointer distance (px) at which the pupils reach full travel. */
const FULL_TRAVEL_AT = 320;

export default function AboutAvatar({ className }: { className?: string }) {
  const rootRef = useRef<HTMLSpanElement>(null);
  const pupilsRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const pupils = pupilsRef.current;
    if (!root || !pupils) return;

    // Hover: wave (for everyone; reduced motion just skips the rocking).
    // Leaving waits a beat, so brushing the edge doesn't restart the wave.
    let restTimer = 0;
    const wave = () => {
      window.clearTimeout(restTimer);
      root.dataset.wave = "true";
    };
    const rest = () => {
      window.clearTimeout(restTimer);
      restTimer = window.setTimeout(() => (root.dataset.wave = "false"), 250);
    };
    root.addEventListener("pointerenter", wave);
    root.addEventListener("pointerleave", rest);
    const unbindWave = () => {
      window.clearTimeout(restTimer);
      root.removeEventListener("pointerenter", wave);
      root.removeEventListener("pointerleave", rest);
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return unbindWave;

    let pointer: { x: number; y: number } | null = null;
    const cur = { x: 0, y: 0 };
    let raf = 0;
    let visible = false;
    const timers = new Set<number>();

    const blink = () => {
      root.dataset.blink = "true";
      const id = window.setTimeout(() => {
        root.dataset.blink = "false";
        timers.delete(id);
      }, 130);
      timers.add(id);
    };
    const scheduleBlink = () => {
      const id = window.setTimeout(
        () => {
          timers.delete(id);
          if (visible) blink();
          scheduleBlink();
        },
        2600 + Math.random() * 3600,
      );
      timers.add(id);
    };
    scheduleBlink();

    const tick = () => {
      raf = 0;
      let tx = 0;
      let ty = 0;
      if (pointer) {
        const r = root.getBoundingClientRect();
        // Aim from the point between the eyes (≈ 58% across, 14.5% down).
        const dx = pointer.x - (r.left + r.width * 0.58);
        const dy = pointer.y - (r.top + r.height * 0.145);
        const dist = Math.hypot(dx, dy) || 1;
        const reach = Math.min(1, dist / FULL_TRAVEL_AT);
        tx = (dx / dist) * reach * MAX_X;
        ty = (dy / dist) * reach * MAX_Y;
      }
      cur.x += (tx - cur.x) * 0.14;
      cur.y += (ty - cur.y) * 0.14;
      pupils.setAttribute(
        "transform",
        `translate(${cur.x.toFixed(2)} ${cur.y.toFixed(2)})`,
      );
      if (Math.abs(tx - cur.x) > 0.02 || Math.abs(ty - cur.y) > 0.02) {
        raf = requestAnimationFrame(tick);
      }
    };
    const kick = () => {
      if (!raf && visible) raf = requestAnimationFrame(tick);
    };
    const onMove = (e: PointerEvent) => {
      pointer = { x: e.clientX, y: e.clientY };
      kick();
    };
    const onLeave = () => {
      pointer = null;
      kick();
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      kick();
    });
    io.observe(root);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", kick, { passive: true });

    return () => {
      unbindWave();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", kick);
      cancelAnimationFrame(raf);
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const { width: W, height: H } = avatarStanding;
  const layer = (src: string, cls: string) => (
    <Image
      className={cls}
      src={src}
      alt=""
      width={W}
      height={H}
      sizes="(max-width: 720px) 44px, 66px"
    />
  );

  return (
    <span
      ref={rootRef}
      className={`${styles.root} ${className ?? ""}`}
      data-blink="false"
      data-wave="false"
    >
      {layer(avatarStanding.stand, styles.stand)}
      {layer(avatarStanding.waveBody, styles.waveBody)}
      {layer(avatarStanding.waveHand, styles.hand)}
      <svg className={styles.eyes} viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
        <defs>
          {EYES.map((e) => (
            <clipPath key={e.id} id={`about-eye-${e.id}`}>
              <path d={e.clip} />
            </clipPath>
          ))}
        </defs>
        <g transform={`translate(${EYE_SHIFT} 0)`}>
          <g className={styles.open}>
            <g ref={pupilsRef}>
              {EYES.map((e) => (
                <g key={e.id} clipPath={`url(#about-eye-${e.id})`}>
                  <ellipse cx={e.cx} cy={e.cy} rx={8.5} ry={12} fill={INK} />
                  <circle cx={e.cx + 2.5} cy={e.cy - 5} r={2.6} fill="#fff" />
                </g>
              ))}
            </g>
          </g>
          {EYES.map((e) => (
            <path
              key={`lid-${e.id}`}
              d={e.lid}
              className={styles.lid}
              stroke={INK}
            />
          ))}
          {EYES.map((e) => (
            <path
              key={`closed-${e.id}`}
              d={e.closed}
              className={styles.closed}
              stroke={INK}
            />
          ))}
        </g>
      </svg>
    </span>
  );
}
