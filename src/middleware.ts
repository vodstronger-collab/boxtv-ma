import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { LOCALE_PREFIX } from "@/lib/locale";

/**
 * Serve `/fr` and `/fr/*` from the unprefixed App Router pages.
 * Rewrite only — no HTTP redirect.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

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
  matcher: ["/fr", "/fr/:path*"],
};
