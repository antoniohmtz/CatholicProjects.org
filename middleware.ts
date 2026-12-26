import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { PORTAL_HOME, PORTAL_LIBRARY_LAUNCHED, isResourcesPath } from "./lib/portal";

const RESOURCE_PREVIEW_IMAGE = /\.(?:png|jpe?g|webp|gif|svg|avif)$/i;

function isResourcePreviewImage(pathname: string) {
  return pathname.startsWith("/resources/") && RESOURCE_PREVIEW_IMAGE.test(pathname);
}

export function middleware(request: NextRequest) {
  if (PORTAL_LIBRARY_LAUNCHED) return NextResponse.next();
  const { pathname } = request.nextUrl;
  if (isResourcePreviewImage(pathname)) return NextResponse.next();
  if (isResourcesPath(pathname)) {
    return NextResponse.redirect(new URL(PORTAL_HOME, request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/resources",
    // Keep the launch hold on library pages and PDFs; preview images must load on the homepage.
    "/resources/:path((?!.*\\.(?:png|jpe?g|webp|gif|svg|avif)$).*)",
  ],
};
