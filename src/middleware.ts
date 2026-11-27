import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { LOCALE_PREFIX } from "@/lib/locale";
import { PATHS } from "@/lib/routes";

/**
 * Serve `/iptv` (home) and `/fr/*` from the unprefixed App Router pages.
 * Rewrite only — no HTTP redirect.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === PATHS.home || pathname === `${PATHS.home}/`) {
    const url = request.nextUrl.clone();
    url.pathname = "/";
    return NextResponse.rewrite(url);
  }

  if (pathname === LOCALE_PREFIX || pathname === `${LOCALE_PREFIX}/`) {
    const url = request.nextUrl.clone();
    url.pathname = "/";
    return NextResponse.rewrite(url);
  }

  if (pathname.startsWith(`${LOCALE_PREFIX}/`)) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(LOCALE_PREFIX.length) || "/";
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/iptv", "/iptv/", "/fr", "/fr/:path*"],
};
