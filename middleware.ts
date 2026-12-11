import { NextRequest, NextResponse } from "next/server";
import { locales, defaultLocale } from "./lib/i18n";

/**
 * Ensures every page is served under a locale prefix (/he, /en).
 * Bare "/" redirects to the default Hebrew locale. The studio and
 * static assets are excluded via the matcher below.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const hasLocale = locales.some(
    (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`)
  );
  if (hasLocale) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Skip Next internals, the Sanity studio, API routes and any file with an extension.
  matcher: ["/((?!_next|studio|api|.*\\..*).*)"],
};
