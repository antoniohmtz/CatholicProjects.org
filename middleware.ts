import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { PORTAL_HOME, PORTAL_LIBRARY_LAUNCHED, isResourcesPath } from "./lib/portal";

export function middleware(request: NextRequest) {
  if (PORTAL_LIBRARY_LAUNCHED) return NextResponse.next();
  if (isResourcesPath(request.nextUrl.pathname)) {
    return NextResponse.redirect(new URL(PORTAL_HOME, request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/resources", "/resources/:path*"],
};
