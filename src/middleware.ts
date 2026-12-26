import { NextResponse, type NextRequest } from "next/server";
import { hasUnlocked, lockCookieName } from "@/lib/caseLock";
import { LOCKED_CASES, PUBLIC_LOCKED_IMAGES } from "@/data/lockedCases";

/**
 * Gate password-protected case studies. Without the unlock cookie:
 * - /work/<slug> shows the lock screen (same URL, so unlocking reloads into
 *   the study);
 * - the study's images (raw, and through the image optimizer) return 404,
 *   except its homepage card.
 */
export async function middleware(req: NextRequest) {
  const { pathname, searchParams } = req.nextUrl;

  // Which locked case, if any, does this request belong to?
  let imagePath: string | null = null;
  if (pathname === "/_next/image") imagePath = searchParams.get("url");
  else if (pathname.startsWith("/img/cases/")) imagePath = pathname;

  for (const slug of LOCKED_CASES) {
    const isPage = pathname === `/work/${slug}` || pathname === `/work/${slug}/`;
    const isImage =
      imagePath !== null &&
      imagePath.startsWith(`/img/cases/${slug}/`) &&
      !PUBLIC_LOCKED_IMAGES.includes(imagePath.split("?")[0]);
    if (!isPage && !isImage) continue;

    const cookie = req.cookies.get(lockCookieName(slug))?.value;
    if (await hasUnlocked(slug, cookie)) return NextResponse.next();

    if (isPage) {
      const res = NextResponse.rewrite(new URL(`/locked/${slug}`, req.url));
      res.headers.set("Cache-Control", "private, no-store");
      res.headers.set("X-Robots-Tag", "noindex");
      return res;
    }
    return new NextResponse(null, { status: 404 });
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/work/:slug*", "/img/cases/:path*", "/_next/image"],
};
