"use client";

import Image from "next/image";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import styles from "./BlckshtReveals.module.css";

const B = "/img/cases/blcksht";
const STAGE_W = 1200;
const EASE = [0.22, 1, 0.36, 1] as const;

/** Where each of the Curator's vibes starts (in the Curator row) and settles (on the card). */
const PICKS = [
  { label: "Culture First", width: 188, from: { x: 752, y: 452 }, to: { x: 76, y: 584 } },
  { label: "Intellectual", width: 176, from: { x: 952, y: 452 }, to: { x: 276, y: 584 } },
];

/**
 * "Who decides an event's vibe": Keyword, AI and Curator light up in turn. The
 * first two agree on only 29% of events, so the Curator's pick wins and its
 * tags travel onto the card. Laid out in a 1200×720 space. Plays once.
 *
 * Reduced motion: the tagged card and the priority rule, with no movement.
 */
export default function BlckshtVibeSort({ caption }: { caption?: string }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(stageRef, { once: true, amount: 0.3 });

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;
    const apply = () =>
      canvas.style.setProperty("--s", String(stage.clientWidth / STAGE_W));
    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(stage);
    return () => ro.disconnect();
  }, []);

  const on = reduce || inView;
  /** Transition for one move; reduced motion jumps straight to the end state. */
  const at = (delay: number, duration = 1.1) =>
    reduce ? { duration: 0 } : { delay, duration, ease: EASE };
  const light = (delay: number, rest: number) => ({
    initial: { opacity: 0.25 },
    animate: { opacity: on ? (reduce ? rest : [0.25, 1, 1, rest]) : 0.25 },
    transition: reduce
      ? { duration: 0 }
      : { delay, duration: 3.3 - delay, times: [0, 0.25, 0.8, 1], ease: EASE },
  });

  return (
    <figure className={styles.figure}>
      <div
        className={`${styles.stage} ${styles.stageVibe}`}
        ref={stageRef}
        role="img"
        aria-label="Keyword and AI agree on an event's vibe only 29% of the time, so a curator's pick wins. The event Culture First Film Social is tagged Culture First and Intellectual. Priority: curator, then AI, then keyword."
      >
        <div className={styles.canvas} ref={canvasRef} aria-hidden="true">
          <div
            className={styles.eventCard}
            style={{ left: 48, top: 48, width: 476, height: 624 }}
          >
            <Image
              src={`${B}/vibe-card-photo.webp`}
              alt=""
              width={910}
              height={867}
              quality={90}
              className={styles.eventPhoto}
              sizes="(max-width: 900px) 45vw, 510px"
            />
            <p className={`${styles.display} ${styles.eventTitle}`}>
              Culture First Film Social
            </p>
            <p className={styles.eventNote}>At most two vibes</p>
          </div>
          {PICKS.map((p) => (
            <div
              key={p.label}
              className={styles.slot}
              style={{ left: p.to.x, top: p.to.y, width: p.width }}
            />
          ))}

          {/* Keyword and AI light up, disagree, then step back */}
          <motion.div
            className={styles.source}
            style={{ left: 580, top: 48, width: 572, height: 124 }}
            {...light(0.2, 0.5)}
          >
            <span className={`${styles.display} ${styles.sourceName}`}>Keyword</span>
            <span className={`${styles.pill} ${styles.pillGuess}`} style={{ right: 28, top: 30, width: 192 }}>
              Lit
            </span>
          </motion.div>
          <motion.div
            className={styles.source}
            style={{ left: 580, top: 256, width: 572, height: 124 }}
            {...light(0.9, 0.5)}
          >
            <span className={`${styles.display} ${styles.sourceName}`}>AI</span>
            <span className={`${styles.pill} ${styles.pillGuess}`} style={{ right: 28, top: 30, width: 192 }}>
              Creative
            </span>
          </motion.div>
          <motion.div
            className={styles.link}
            style={{ left: 864, top: 172, height: 84 }}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: on ? 1 : 0 }}
            transition={at(1.5, 0.8)}
          />
          <motion.div
            className={styles.agreement}
            style={{ left: 736, top: 185, width: 260 }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={on ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={at(1.6, 0.8)}
          >
            29% agreement
          </motion.div>

          {/* Curator wins */}
          <motion.div
            className={styles.source}
            style={{ left: 580, top: 420, width: 572, height: 124 }}
            initial={{ opacity: 0.25 }}
            animate={{ opacity: on ? 1 : 0.25 }}
            transition={at(2.4, 0.8)}
          >
            <motion.div
              className={styles.sourceWin}
              initial={{ opacity: 0 }}
              animate={{ opacity: on ? 1 : 0 }}
              transition={at(2.9, 0.8)}
            />
            <span className={`${styles.display} ${styles.sourceName}`} style={{ left: 28, fontSize: 40 }}>
              Curator
            </span>
            {/* Left behind once the picks travel to the card */}
            {PICKS.map((p) => (
              <span
                key={p.label}
                className={`${styles.pill} ${styles.pillPicked}`}
                style={{ left: p.from.x - 582, top: 30, width: p.width }}
              >
                {p.label}
              </span>
            ))}
          </motion.div>
          {PICKS.map((p, i) => (
            <motion.div
              key={p.label}
              className={styles.pill}
              style={{ left: 0, top: 0, width: p.width }}
              initial={{ ...p.from, opacity: 0 }}
              animate={on ? { ...p.to, opacity: 1 } : { ...p.from, opacity: 0 }}
              transition={
                reduce
                  ? { duration: 0 }
                  : {
                      default: at(3.6 + i * 0.15, 1.3),
                      opacity: { delay: 2.5, duration: 0.5 },
                    }
              }
            >
              {p.label}
            </motion.div>
          ))}

          <motion.p
            className={`${styles.display} ${styles.rule}`}
            style={{ left: 580, top: 596 }}
            initial={{ opacity: 0, y: 24 }}
            animate={on ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={at(4.8, 1)}
          >
            <span>Curator</span>
            <span className={styles.ruleSep}>&gt;</span>
            <span>AI</span>
            <span className={styles.ruleSep}>&gt;</span>
            <span>Keyword</span>
          </motion.p>
        </div>
      </div>
      {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
    </figure>
  );
}
