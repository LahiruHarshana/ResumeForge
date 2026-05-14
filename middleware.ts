import { NextResponse, type NextRequest } from "next/server";

const protectedPaths = ["/dashboard", "/editor", "/settings"];

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const isProtected = protectedPaths.some((path) => pathname.startsWith(path));
  if (!isProtected) return NextResponse.next();

  const hasDemoSession = request.cookies.get("resumeforge-demo-session")?.value;
  const hasAuthSession =
    request.cookies.get("authjs.session-token")?.value ||
    request.cookies.get("__Secure-authjs.session-token")?.value;

  if (!hasDemoSession && !hasAuthSession) {
    const url = new URL("/login", request.url);
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/editor/:path*", "/settings/:path*"]
};
