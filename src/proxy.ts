import { NextRequest, NextResponse } from "next/server";
import { getTrustedCountry, isVerifiedSearchCrawler } from "@/lib/location";

export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  if (
    pathname === "/us-only" ||
    pathname.startsWith("/api/") ||
    pathname === "/admin" ||
    pathname.startsWith("/admin/")
  ) {
    return NextResponse.next();
  }
  if (/\.(?:avif|gif|jpe?g|png|svg|webp|ico|woff2?|ttf|css|js|mp4)$/i.test(pathname)) {
    return NextResponse.next();
  }

  const country = getTrustedCountry(request);
  if (!country || country === "US") return NextResponse.next();

  const isPublicRead = request.method === "GET" || request.method === "HEAD";
  if (isPublicRead && await isVerifiedSearchCrawler(request)) return NextResponse.next();

  return NextResponse.redirect(new URL("/us-only", request.url));
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icon.svg|robots.txt|sitemap.xml).*)"],
};
