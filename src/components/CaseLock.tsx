"use client";

import { useEffect, useId, useRef, useState } from "react";
import styles from "./CaseLock.module.css";

/** Remembers in this browser that a case was unlocked, so its card links. */
export const unlockedFlag = (slug: string) => `case-unlocked:${slug}`;

/**
 * Password prompt for a locked case study. "card" is an overlay over a
 * homepage card: hovering (or focusing) shows an Unlock button, and clicking
 * it turns the same overlay into a password field. "page" is the lock screen
 * at the study's own URL, with the field already showing.
 */
export default function CaseLock({
  slug,
  project,
  variant,
  open: openProp,
  onClose,
}: {
  slug: string;
  project: string;
  variant: "card" | "page";
  /** Card only: open straight to the field (from the card's Unlock pill). */
  open?: boolean;
  onClose?: () => void;
}) {
  const [open, setOpen] = useState(variant === "page");
  const [value, setValue] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [checking, setChecking] = useState(false);
  const [shake, setShake] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const id = useId();

  useEffect(() => {
    if (openProp) setOpen(true);
  }, [openProp]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  // The shake re-creates the field, so focus it again once it's back.
  useEffect(() => {
    if (shake > 0) inputRef.current?.select();
  }, [shake]);

  const close = () => {
    if (variant === "page") return;
    setOpen(false);
    setValue("");
    setError(null);
    onClose?.();
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (checking) return;
    if (!value) {
      setError("Enter the password.");
      setShake((n) => n + 1);
      return;
    }
    setChecking(true);
    setError(null);
    try {
      const res = await fetch("/api/unlock", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, password: value }),
      });
      if (res.ok) {
        try {
          localStorage.setItem(unlockedFlag(slug), "1");
        } catch {}
        // A full load, so no cached copy of the lock screen is reused.
        window.location.assign(`/work/${slug}`);
        return;
      }
      const data = await res.json().catch(() => null);
      setError(data?.error ?? "Incorrect password. Try again.");
    } catch {
      setError("Couldn't check the password. Try again.");
    }
    setChecking(false);
    setShake((n) => n + 1);
  };

  return (
    <div
      className={`${styles.lock} ${styles[variant]}`}
      data-open={open || undefined}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          e.stopPropagation();
          close();
        }
      }}
    >
      {!open ? (
        <button
          type="button"
          className={styles.unlock}
          onClick={() => setOpen(true)}
        >
          <LockIcon />
          Unlock
        </button>
      ) : (
        <form className={styles.form} onSubmit={submit} noValidate>
          <label htmlFor={`${id}-pw`} className={styles.label}>
            <LockIcon />
            {variant === "page"
              ? "Enter the password to view this case study"
              : `${project} is password protected`}
          </label>
          <div
            key={shake}
            className={styles.field}
            data-error={error ? true : undefined}
            data-shake={shake > 0 && error ? true : undefined}
          >
            <input
              ref={inputRef}
              id={`${id}-pw`}
              type="password"
              autoComplete="off"
              placeholder="Password"
              value={value}
              onChange={(e) => {
                setValue(e.target.value);
                if (error) setError(null);
              }}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? `${id}-err` : undefined}
              className={styles.input}
            />
            <button
              type="submit"
              className={styles.submit}
              aria-label="Unlock case study"
              disabled={checking}
            >
              {checking ? (
                <span className={styles.spinner} aria-hidden="true" />
              ) : (
                <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
                  <path
                    d="M4 10h11M10.5 5.5 15 10l-4.5 4.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </button>
          </div>
          <p id={`${id}-err`} className={styles.error} role="alert">
            {error ?? ""}
          </p>
          {variant === "card" && (
            <button type="button" className={styles.cancel} onClick={close}>
              Cancel
            </button>
          )}
        </form>
      )}
    </div>
  );
}

function LockIcon() {
  return (
    <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
      <rect x="4" y="9" width="12" height="8.5" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M6.75 9V6.5a3.25 3.25 0 0 1 6.5 0V9" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
