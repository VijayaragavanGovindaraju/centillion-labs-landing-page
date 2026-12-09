import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

function parseAcceptQuality(accept: string, targetTypes: string[]): number {
  let bestQ = 0;
  for (const part of accept.split(",")) {
    const [rawType, ...params] = part.trim().toLowerCase().split(";");
    if (!targetTypes.includes(rawType)) continue;
    let q = 1;
    for (const param of params) {
      const [key, val] = param.trim().split("=");
      if (key === "q" && val !== undefined) {
        const parsed = Number.parseFloat(val);
        if (!Number.isNaN(parsed)) q = parsed;
      }
    }
    if (q > bestQ) bestQ = q;
  }
  return bestQ;
}

function prefersMarkdown(acceptHeader: string | null): boolean {
  if (!acceptHeader) return false;
  const markdownQ = parseAcceptQuality(acceptHeader, [
    "text/markdown",
    "text/x-markdown",
    "text/plain",
  ]);
  if (markdownQ <= 0) return false;
  const htmlQ = parseAcceptQuality(acceptHeader, [
    "text/html",
    "application/xhtml+xml",
  ]);
  return markdownQ >= htmlQ;
}

const WORKBENCH_COOKIE = "cl_wb_unlocked";
const ROBOTS_NOINDEX_HEADER = "noindex, nofollow, noarchive";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/workbench" || pathname.startsWith("/workbench/")) {
    const isUnlocked = request.cookies.get(WORKBENCH_COOKIE)?.value === "1";
    if (!isUnlocked) {
      const response = NextResponse.redirect(
        new URL("/#palantir", request.url),
        307,
      );
      response.headers.set("X-Robots-Tag", ROBOTS_NOINDEX_HEADER);
      return response;
    }

    const response = NextResponse.next();
    response.headers.set("X-Robots-Tag", ROBOTS_NOINDEX_HEADER);
    return response;
  }

  if (prefersMarkdown(request.headers.get("accept"))) {
    return NextResponse.rewrite(new URL("/api/markdown", request.url));
  }

  const response = NextResponse.next();
  response.headers.append("Vary", "Accept");
  return response;
}

export const config = {
  matcher: ["/", "/workbench", "/workbench/:path*"],
};
