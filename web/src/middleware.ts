import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const defaultLocale = "en" as const;

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/static") ||
    pathname === "/favicon.ico" ||
    pathname === "/robots.txt"
  ) {
    return NextResponse.next();
  }

  const segments = pathname.split("/");
  const first = segments[1];
  if (!first) {
    const url = req.nextUrl.clone();
    url.pathname = `/${defaultLocale}`;
    return NextResponse.redirect(url);
  }
  if (first !== defaultLocale) {
    const rest = segments.slice(2).join("/");
    const url = req.nextUrl.clone();
    url.pathname = rest ? `/${defaultLocale}/${rest}` : `/${defaultLocale}`;
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next|static|favicon.ico|robots.txt).*)"],
};