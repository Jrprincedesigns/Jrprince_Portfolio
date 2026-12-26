"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/data/site";
import styles from "./Nav.module.css";

const PILL_W = 478; //  logo + links pill (Figma 4344-1867)
const LOGO_LEFT = 24;

/**
 * Global glass-pill nav for the remaining pages. Home and the case studies have
 * the bottom dock (HomeDock) instead. Darker fill so it reads on light case-study pages.
 */
export default function Nav() {
  const pathname = usePathname();

  const logo = (
    <Image
      src="/img/logo-script.png"
      alt=""
      width={458}
      height={190}
      className={styles.logo}
      priority
    />
  );

  const links = (
    <ul className={styles.links}>
      {site.nav.map((item) => (
        <li key={item.href}>
          <a href={item.href} className={styles.link}>
            {item.label}
          </a>
        </li>
      ))}
    </ul>
  );

  /** The full, always-visible pill used everywhere except the home hero. */
  const pill = (
    <header className={styles.header}>
      <nav
        className={`${styles.pill} ${styles.solid}`}
        style={{ width: PILL_W }}
        aria-label="Primary"
      >
        <Link
          href="/"
          className={styles.brand}
          style={{ left: LOGO_LEFT }}
          aria-label={`${site.name} — home`}
        >
          {logo}
        </Link>
        {links}
      </nav>
    </header>
  );

  // Home and the case studies carry the bottom dock (HomeDock) instead.
  if (pathname === "/" || pathname.startsWith("/work/") || pathname.startsWith("/locked/")) return null;
  return pill;
}
