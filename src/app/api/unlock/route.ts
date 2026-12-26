import { NextRequest, NextResponse } from "next/server";
import { isLockedCase } from "@/data/lockedCases";
import {
  lockCookieName,
  passwordFor,
  safeEqual,
  unlockToken,
} from "@/lib/caseLock";

/**
 * POST /api/unlock  { slug, password }
 * 204 + an httpOnly cookie when the password is right; 401 when it isn't;
 * 429 after too many wrong tries; 503 if no password is configured.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_TRIES = 10;
const COOKIE_DAYS = 30;

/** Best-effort, per warm instance: wrong tries by IP in the last window. */
const tries = new Map<string, { count: number; start: number }>();

function clientKey(req: NextRequest): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0].trim() ??
    req.headers.get("x-real-ip") ??
    "unknown"
  );
}

export async function POST(req: NextRequest) {
  let body: { slug?: unknown; password?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Bad request." }, { status: 400 });
  }
  const slug = typeof body.slug === "string" ? body.slug : "";
  const password = typeof body.password === "string" ? body.password : "";
  if (!isLockedCase(slug) || password.length > 200) {
    return NextResponse.json({ error: "Bad request." }, { status: 400 });
  }

  const expected = passwordFor(slug);
  if (!expected) {
    return NextResponse.json(
      { error: "This case study can't be unlocked right now." },
      { status: 503 },
    );
  }

  const key = `${slug}:${clientKey(req)}`;
  const now = Date.now();
  const entry = tries.get(key);
  if (entry && now - entry.start < WINDOW_MS && entry.count >= MAX_TRIES) {
    return NextResponse.json(
      { error: "Too many tries. Please wait a few minutes." },
      { status: 429 },
    );
  }

  if (!safeEqual(password, expected)) {
    if (!entry || now - entry.start >= WINDOW_MS) {
      tries.set(key, { count: 1, start: now });
    } else {
      entry.count += 1;
    }
    if (tries.size > 1000) tries.clear();
    return NextResponse.json(
      { error: "Incorrect password. Try again." },
      { status: 401 },
    );
  }

  tries.delete(key);
  const res = new NextResponse(null, { status: 204 });
  res.cookies.set(lockCookieName(slug), (await unlockToken(slug))!, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: COOKIE_DAYS * 24 * 60 * 60,
  });
  return res;
}
