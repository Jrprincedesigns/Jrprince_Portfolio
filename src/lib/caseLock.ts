import { lockCookieName } from "@/data/lockedCases";

/** The server-side password for a locked case, if one is configured. */
export function passwordFor(slug: string): string | undefined {
  const value = process.env[`CASE_PASSWORD_${slug.toUpperCase()}`];
  return value && value.length > 0 ? value : undefined;
}

const enc = new TextEncoder();

async function hmacHex(key: string, message: string): Promise<string> {
  const k = await crypto.subtle.importKey(
    "raw",
    enc.encode(key),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", k, enc.encode(message));
  return Array.from(new Uint8Array(sig), (b) =>
    b.toString(16).padStart(2, "0"),
  ).join("");
}

/**
 * The cookie value that proves a case was unlocked: an HMAC keyed by the
 * password, so it can't be forged without it and changing the password
 * signs everyone out.
 */
export async function unlockToken(slug: string): Promise<string | null> {
  const password = passwordFor(slug);
  if (!password) return null;
  return hmacHex(password, `unlock:${slug}`);
}

/** Compare two strings in time that doesn't depend on where they differ. */
export function safeEqual(a: string, b: string): boolean {
  const x = enc.encode(a);
  const y = enc.encode(b);
  let diff = x.length ^ y.length;
  for (let i = 0; i < Math.max(x.length, y.length); i++) {
    diff |= (x[i] ?? 0) ^ (y[i] ?? 0);
  }
  return diff === 0;
}

/** True if the request's cookie unlocks this case. Fails closed. */
export async function hasUnlocked(
  slug: string,
  cookieValue: string | undefined,
): Promise<boolean> {
  if (!cookieValue) return false;
  const token = await unlockToken(slug);
  return token !== null && safeEqual(cookieValue, token);
}

export { lockCookieName };
