import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { PORTAL_HOME, PORTAL_LIBRARY_LAUNCHED, isResourcesPath } from "./lib/portal";

function isSpanishPath(pathname: string) {
  return (
    pathname.includes("/santos") ||
    pathname.includes("/apoyo") ||
    pathname === "/es" ||
    pathname.startsWith("/es/")
  );
}

const RESOURCE_PREVIEW_IMAGE = /\.(?:png|jpe?g|webp|gif|svg|avif)$/i;

function isResourcePreviewImage(pathname: string) {
  return pathname.startsWith("/resources/") && RESOURCE_PREVIEW_IMAGE.test(pathname);
}

function withLang(request: NextRequest) {
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-cp-lang", isSpanishPath(request.nextUrl.pathname) ? "es" : "en");
  return requestHeaders;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const requestHeaders = withLang(request);

  if (!PORTAL_LIBRARY_LAUNCHED) {
    if (isResourcePreviewImage(pathname)) {
      return NextResponse.next({ request: { headers: requestHeaders } });
    }
    if (isResourcesPath(pathname)) {
      return NextResponse.redirect(new URL(PORTAL_HOME, request.url));
    }
  }

  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|icon.svg|apple-icon|brand/|images/|.*\\.(?:png|jpe?g|webp|gif|svg|avif|ico)$).*)",
  ],
};
