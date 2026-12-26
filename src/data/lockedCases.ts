/**
 * Case studies behind a password. The password itself lives only in the
 * server environment (CASE_PASSWORD_<SLUG>, e.g. CASE_PASSWORD_BLCKSHT), never
 * in this public repo or the client bundle.
 */
export const LOCKED_CASES: readonly string[] = ["blcksht"];

export const isLockedCase = (slug: string) => LOCKED_CASES.includes(slug);

/** Name of the httpOnly cookie that proves a visitor unlocked a case. */
export const lockCookieName = (slug: string) => `case_unlock_${slug}`;

/** Images that stay public while a case is locked (its homepage card). */
export const PUBLIC_LOCKED_IMAGES = ["/img/cases/blcksht/card.webp"];
