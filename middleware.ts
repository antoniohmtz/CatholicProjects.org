import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { PORTAL_HOME, PORTAL_LIBRARY_LAUNCHED, isResourcesPath } from "./lib/portal";
import { parsePrintableDetailPath, publishedPrintableDetailExists } from "./lib/printableDetailGuard";
import {
  canonicalAppRedirectUrl,
  isAppHost,
  legacyRedirectDestination,
} from "./lib/legacyRedirects";

function isSpanishPath(pathname: string) {
  return (
    pathname.includes("/santos") ||
    pathname.includes("/calendario") ||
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

function rewritePrintableNotFound(request: NextRequest, requestHeaders: Headers) {
  const notFoundUrl = request.nextUrl.clone();
  notFoundUrl.pathname = "/__printable-not-found";
  return NextResponse.rewrite(notFoundUrl, { request: { headers: requestHeaders } });
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const requestHeaders = withLang(request);

  if (isAppHost(request.headers.get("host"))) {
    return NextResponse.redirect(canonicalAppRedirectUrl(pathname, request.nextUrl.search), 308);
  }

  const legacyDestination = legacyRedirectDestination(pathname);
  if (legacyDestination) {
    return NextResponse.redirect(new URL(legacyDestination, request.url), 308);
  }

  if (!PORTAL_LIBRARY_LAUNCHED) {
    if (isResourcePreviewImage(pathname)) {
      return NextResponse.next({ request: { headers: requestHeaders } });
    }
    if (isResourcesPath(pathname)) {
      return NextResponse.redirect(new URL(PORTAL_HOME, request.url));
    }
  }

  const printableDetail = parsePrintableDetailPath(pathname);
  if (printableDetail.kind === "invalid") {
    return rewritePrintableNotFound(request, requestHeaders);
  }
  if (printableDetail.kind === "detail") {
    const exists = await publishedPrintableDetailExists(printableDetail.category, printableDetail.slug);
    if (exists === false) {
      return rewritePrintableNotFound(request, requestHeaders);
    }
  }

  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|icon.svg|apple-icon|BingSiteAuth.xml|brand/|images/|.*\\.(?:png|jpe?g|webp|gif|svg|avif|ico)$).*)",
  ],
};
