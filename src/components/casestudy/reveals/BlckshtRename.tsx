"use client";

import Image from "next/image";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import styles from "./BlckshtReveals.module.css";

const B = "/img/cases/blcksht";
const STAGE_W = 1200;
const EASE = [0.22, 1, 0.36, 1] as const;

const ICONS = [
  { src: "icon-1-at.webp", size: 128, month: "Jan", x: 48, delay: 0.1 },
  { src: "icon-2-wordmark-purple.webp", size: 512, month: "Jul", x: 248, delay: 0.7 },
  { src: "icon-3-wordmark-black.webp", size: 512, month: "Jul", x: 448, delay: 1.3 },
  { src: "icon-4-mark.webp", size: 512, month: "Oct", x: 648, delay: 3.0 },
];
const ICON = 168;

/**
 * "Getting through App Review": the app icon steps through its history, a
 * rejection lands before the last step, then the phone carrying the "BLCKSHT
 * has moved" notice rises in. Laid out in a 1200×720 space. Plays once.
 *
 * Reduced motion: the full row, the tag and the phone, with no movement.
 */
export default function BlckshtRename({ caption }: { caption?: string }) {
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
        className={`${styles.stage} ${styles.stageRename}`}
        ref={stageRef}
        role="img"
        aria-label="The app icon changes four times in a year: an at sign in January, a purple wordmark and then a black wordmark in July, and an exclamation mark with a B in October, after a rejection under guideline 2.3.8. A phone then shows the BLCKSHT has moved notice."
      >
        <div className={styles.canvas} ref={canvasRef} aria-hidden="true">
          {/* Line that joins the icons: up to the rejection, then on to the last step */}
          <motion.div
            className={styles.track}
            style={{ left: 132, top: 358, width: 400 }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: on ? 1 : 0 }}
            transition={at(0.4, 1.4)}
          />
          <motion.div
            className={styles.track}
            style={{ left: 532, top: 358, width: 200 }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: on ? 1 : 0 }}
            transition={at(2.8, 1)}
          />

          {ICONS.map((icon) => (
            <motion.div
              key={icon.src}
              className={styles.abs}
              style={{ left: icon.x, top: 276, width: ICON }}
              initial={{ opacity: 0, x: -40, scale: 0.86 }}
              animate={
                on ? { opacity: 1, x: 0, scale: 1 } : { opacity: 0, x: -40, scale: 0.86 }
              }
              transition={at(icon.delay)}
            >
              <div className={styles.icon} style={{ left: 0, top: 0, width: ICON, height: ICON }}>
                <Image
                  src={`${B}/${icon.src}`}
                  alt=""
                  width={icon.size}
                  height={icon.size}
                  quality={90}
                  className={styles.iconImg}
                  sizes="(max-width: 900px) 20vw, 180px"
                />
              </div>
              <p
                className={`${styles.display} ${styles.month}`}
                style={{ left: 0, top: ICON + 26, width: ICON }}
              >
                {icon.month}
              </p>
            </motion.div>
          ))}

          <motion.div
            className={styles.rejected}
            style={{ left: 432, top: 176, width: 400 }}
            initial={{ opacity: 0, y: -24, scale: 0.9 }}
            animate={
              on ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: -24, scale: 0.9 }
            }
            transition={at(2.1, 1)}
          >
            Rejected · Guideline 2.3.8
          </motion.div>

          {/* The new home: rises from below the stage */}
          <motion.div
            className={styles.phone}
            style={{ left: 868, top: 36, width: 299, height: 647 }}
            initial={{ y: 720 }}
            animate={{ y: on ? 0 : 720 }}
            transition={at(3.8, 1.6)}
          >
            <Image
              src={`${B}/moved-notice.webp`}
              alt=""
              width={720}
              height={1558}
              quality={90}
              className={styles.phoneImg}
              sizes="(max-width: 900px) 40vw, 320px"
            />
          </motion.div>
        </div>
      </div>
      {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
    </figure>
  );
}
