import { NextRequest, NextResponse } from "next/server";

const PRIMARY_DOMAIN = "https://digitonixexperts.com";

export function middleware(request: NextRequest) {
  // Permanently send visitors and search crawlers from the default Vercel
  // hostname to the branded domain, preserving the page path and query.
  if (request.nextUrl.hostname === "digitonixexperts2026.vercel.app") {
    const destination = new URL(
      request.nextUrl.pathname + request.nextUrl.search,
      PRIMARY_DOMAIN
    );
    return NextResponse.redirect(destination, 308);
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-pathname", request.nextUrl.pathname);
  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
