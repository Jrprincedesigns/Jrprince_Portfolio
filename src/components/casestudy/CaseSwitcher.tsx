import Link from "next/link";
import Image from "next/image";
import type { CSSProperties } from "react";
import { caseStudies } from "@/data/home";
import styles from "./CaseSwitcher.module.css";

/**
 * End-of-study switcher: every case study as a brand-coloured tile, with the
 * one being read marked rather than linked. "Next" names the study that
 * follows so the obvious move is one click.
 */
export default function CaseSwitcher({ current }: { current: string }) {
  const i = caseStudies.findIndex((c) => c.slug === current);
  const next = caseStudies[(i + 1) % caseStudies.length];

  return (
    <nav className={styles.switcher} aria-label="More case studies">
      <div className={styles.head}>
        <h2 className={styles.heading}>More work</h2>
        {next && next.slug !== current && (
          <Link href={`/work/${next.slug}`} className={styles.next}>
            Next: {next.project} <span aria-hidden="true">→</span>
          </Link>
        )}
      </div>
      <ul className={styles.grid}>
        {caseStudies.map((c) => {
          const here = c.slug === current;
          const style = { "--band": c.band } as CSSProperties;
          const inner = (
            <>
              <span className={styles.thumb}>
                <Image
                  src={c.cardImage.src}
                  alt=""
                  width={c.cardImage.width}
                  height={c.cardImage.height}
                  sizes="(max-width: 720px) 40vw, 240px"
                />
              </span>
              <span className={styles.text}>
                <span className={styles.project}>{c.project}</span>
                <span className={styles.status}>{here ? "You’re here" : "Read case study"}</span>
              </span>
            </>
          );
          return (
            <li key={c.slug} style={style} className={here ? styles.here : undefined}>
              {here ? (
                <span className={styles.tile} aria-current="page">
                  {inner}
                </span>
              ) : (
                <Link href={`/work/${c.slug}`} className={styles.tile}>
                  {inner}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
