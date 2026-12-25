"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/data/site";
import DockChat, { type DockChatHandle } from "./DockChat";
import styles from "./HomeDock.module.css";

export interface DockLink {
  id: string;
  label: string;
  /** Link elsewhere (e.g. "/#work" from a case study) instead of "#id". */
  href?: string;
}

/**
 * Floating pill nav pinned to the bottom of the home page and case studies. Highlights the
 * section in view; the two icons open the résumé and an email. "Chat" grows
 * the portfolio chat out of the dock; picking anything else in the dock, the
 * close button or Escape folds it back in.
 */
export default function HomeDock({ links }: { links: DockLink[] }) {
  const [active, setActive] = useState<string | null>(null);
  const [chatOpen, setChatOpen] = useState(false);
  const chatRef = useRef<DockChatHandle>(null);
  const chatButtonRef = useRef<HTMLButtonElement>(null);

  // Put the cursor in the message box once the card has opened out.
  useEffect(() => {
    if (!chatOpen) return;
    const t = window.setTimeout(() => chatRef.current?.focus(), 260);
    return () => window.clearTimeout(t);
  }, [chatOpen]);

  function closeChat(returnFocus = false) {
    setChatOpen(false);
    if (returnFocus) chatButtonRef.current?.focus();
  }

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
      { rootMargin: "-45% 0px -45% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [links]);

  return (
    <nav className={styles.dock} aria-label="Sections">
      <DockChat
        id="dock-chat"
        ref={chatRef}
        open={chatOpen}
        onClose={() => closeChat(true)}
      />
      <ul className={styles.list}>
        {links.map((l) => (
          <li key={l.id}>
            <a
              href={l.href ?? `#${l.id}`}
              className={styles.link}
              aria-current={!chatOpen && active === l.id ? "true" : undefined}
              onClick={() => closeChat()}
            >
              {l.label}
            </a>
          </li>
        ))}
        <li>
          <button
            ref={chatButtonRef}
            type="button"
            className={`${styles.link} ${styles.chat}`}
            aria-expanded={chatOpen}
            aria-controls="dock-chat"
            data-cta="Open chat"
            onClick={() => setChatOpen((o) => !o)}
          >
            Chat
          </button>
        </li>
        <li className={styles.sep} aria-hidden="true" />
        <li>
          <a
            href={site.resume}
            target="_blank"
            rel="noopener"
            data-cta="Résumé"
            onClick={() => closeChat()}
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
            onClick={() => closeChat()}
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
