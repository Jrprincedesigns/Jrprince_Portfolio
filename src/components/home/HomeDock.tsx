"use client";

import { useEffect, useState } from "react";
import { site } from "@/data/site";
import styles from "./HomeDock.module.css";

export interface DockLink {
  id: string;
  label: string;
  /** Link elsewhere (e.g. "/#work" from a case study) instead of "#id". */
  href?: string;
}

/**
 * Floating pill nav pinned to the bottom of the home page and case studies. Highlights the
 * section in view; the two icons open the résumé and an email.
 */
export default function HomeDock({ links }: { links: DockLink[] }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const els = links
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
        }
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [links]);

  return (
    <nav className={styles.dock} aria-label="Sections">
      <ul className={styles.list}>
        {links.map((l) => (
          <li key={l.id}>
            <a
              href={l.href ?? `#${l.id}`}
              className={styles.link}
              aria-current={active === l.id ? "true" : undefined}
            >
              {l.label}
            </a>
          </li>
        ))}
        <li className={styles.sep} aria-hidden="true" />
        <li>
          <a
            href={site.resume}
            target="_blank"
            rel="noopener"
            data-cta="Résumé"
            className={styles.icon}
            aria-label="Résumé (PDF)"
            title="Résumé"
          >
            <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
              <path
                d="M5 2.75h6.5L15 6.25v11H5z M11.5 2.75v3.5H15 M7.5 10h5 M7.5 13h5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </li>
        <li>
          <a
            href={`mailto:${site.email}`}
            className={styles.icon}
            aria-label="Email me"
            title="Email"
            data-cta="Email me"
          >
            <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
              <path
                d="M3 5h14v10H3z M3 5.5l7 5 7-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </li>
      </ul>
    </nav>
  );
}
