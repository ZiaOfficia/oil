import { NextResponse, type NextRequest } from "next/server";
import { isLive } from "@/lib/site";

/** Pages not yet listed in `livePages` (src/lib/site.ts) redirect to the home page. */
export function proxy(req: NextRequest) {
  if (!isLive(req.nextUrl.pathname)) {
    return NextResponse.redirect(new URL("/", req.url));
  }
  return NextResponse.next();
}

export const config = {
  // only page routes: skip api, Next internals, images and files with an extension
  matcher: ["/((?!api|_next|img|.*\\..*).*)"],
};
