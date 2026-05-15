import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PROTECTED_PATHS = ["/workspace", "/timeline", "/insights", "/flow", "/settings"];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isProtected = PROTECTED_PATHS.some(
    (p) => pathname === p || pathname.startsWith(p + "/")
  );

  if (isProtected) {
    const session = request.cookies.get("reflectflow_session");
    if (!session?.value) {
      return NextResponse.redirect(new URL("/gate", request.url));
    }
    try {
      const parsed = JSON.parse(session.value);
      if (!parsed.userId || !parsed.role) {
        return NextResponse.redirect(new URL("/gate", request.url));
      }
    } catch {
      return NextResponse.redirect(new URL("/gate", request.url));
    }
  }

  // Redirect authenticated USERS away from gate (guests can re-enter)
  if (pathname === "/gate") {
    const session = request.cookies.get("reflectflow_session");
    if (session?.value) {
      try {
        const parsed = JSON.parse(session.value);
        if (parsed.role === "user") {
          return NextResponse.redirect(new URL("/workspace", request.url));
        }
      } catch { /* not authenticated */ }
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|api/|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
