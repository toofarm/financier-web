import { NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
  // Check for access token in cookies
  const accessToken = req.cookies.get("access_token");

  // If no token and trying to access protected route, redirect to login
  if (!accessToken) {
    const loginUrl = new URL("/auth/login", req.url);
    loginUrl.searchParams.set("callbackUrl", req.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Token exists, allow request to proceed
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/profile/:path*", "/settings/:path*"],
};
