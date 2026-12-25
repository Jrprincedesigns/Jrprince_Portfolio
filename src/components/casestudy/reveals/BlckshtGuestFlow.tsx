"use client";

import Image from "next/image";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import styles from "./BlckshtReveals.module.css";

const B = "/img/cases/blcksht";
const STAGE_W = 1200;
const EASE = [0.22, 1, 0.36, 1] as const;

const PHONE = { width: 320, height: 692 };
const PHONES = [
  { src: "sign-in.webp", step: "Browse first", x: 60, delay: 0 },
  { src: "discover.webp", step: "Look around", x: 440, delay: 1.7 },
  { src: "event-sheet-clean.webp", step: "Sign in last", x: 820, delay: 2.9 },
];

/**
 * "Browsing first": a guest taps "Browse events", moves through Discover to an
 * event, and only meets sign-in on tapping the heart. Laid out in a 1200×850
 * space. Plays once.
 *
 * Reduced motion: all three phones with the sign-in sheet open.
 */
export default function BlckshtGuestFlow({ caption }: { caption?: string }) {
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

  return (
    <figure className={styles.figure}>
      <div
        className={`${styles.stage} ${styles.stageGuest}`}
        ref={stageRef}
        role="img"
        aria-label="Three phones. A guest taps Browse events on the landing screen, looks through Discover, and opens an event. Only when they tap the heart to save it does a Sign in to save sheet appear."
      >
        <div className={styles.canvas} ref={canvasRef} aria-hidden="true">
          {PHONES.map((p, i) => (
            <motion.div
              key={p.src}
              className={styles.abs}
              style={{ left: p.x, top: 48, width: PHONE.width }}
              initial={i === 0 ? false : { opacity: 0, x: 120 }}
              animate={on || i === 0 ? { opacity: 1, x: 0 } : { opacity: 0, x: 120 }}
              transition={at(p.delay, 1.2)}
            >
              <div className={styles.phone} style={{ left: 0, top: 0, ...PHONE }}>
                <Image
                  src={`${B}/${p.src}`}
                  alt=""
                  width={720}
                  height={1558}
                  quality={90}
                  className={styles.phoneImg}
                  sizes="(max-width: 900px) 30vw, 350px"
                />

                {/* "Browse events": two pulses, then the ring stays */}
                {i === 0 && (
                  <motion.div
                    className={styles.pulse}
                    style={{ left: 80, top: 219, width: 160, height: 50 }}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={
                      !on
                        ? { opacity: 0, scale: 0.9 }
                        : reduce
                          ? { opacity: 1, scale: 1 }
                          : { opacity: [0, 1, 0.35, 1, 1], scale: [0.9, 1.1, 1, 1.1, 1] }
                    }
                    transition={
                      reduce ? { duration: 0 } : { delay: 0.3, duration: 1.6, ease: "easeInOut" }
                    }
                  />
                )}

                {/* Heart tapped → sign-in sheet */}
                {i === 2 && (
                  <>
                    <motion.div
                      className={styles.scrim}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: on ? 1 : 0 }}
                      transition={at(5, 1)}
                    />
                    <motion.div
                      className={styles.pulse}
                      style={{ left: 262, top: 55, width: 48, height: 48 }}
                      initial={{ opacity: 0, scale: 0.6 }}
                      animate={on ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }}
                      transition={at(4.4, 0.6)}
                    />
                    <motion.div
                      className={styles.tap}
                      style={{ left: 262, top: 55, width: 48, height: 48 }}
                      initial={{ opacity: 0, scale: 1.4 }}
                      animate={
                        on && !reduce
                          ? { opacity: [0, 0.8, 0], scale: [1.4, 0.8, 1.3] }
                          : { opacity: 0, scale: 1.4 }
                      }
                      transition={
                        reduce
                          ? { duration: 0 }
                          : { delay: 4.2, duration: 0.8, ease: "easeInOut" }
                      }
                    />
                    <motion.div
                      className={styles.sheet}
                      initial={{ y: "100%" }}
                      animate={{ y: on ? "0%" : "100%" }}
                      transition={at(5, 1.2)}
                    >
                      <p className={`${styles.display} ${styles.sheetTitle}`}>Sign in to save</p>
                      <div className={styles.sheetBtn}>Continue with Apple</div>
                      <div className={styles.sheetBtn}>Continue with Google</div>
                    </motion.div>
                  </>
                )}
              </div>
              <p
                className={`${styles.display} ${styles.step} ${i === 2 ? styles.stepAccent : ""}`}
                style={{ left: 0, top: PHONE.height + 28, width: PHONE.width }}
              >
                {p.step}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
      {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
    </figure>
  );
}
