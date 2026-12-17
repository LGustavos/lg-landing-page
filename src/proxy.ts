import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/session-token";

export async function proxy(request: NextRequest) {
  const authenticated = await verifySessionToken(request.cookies.get(SESSION_COOKIE)?.value);

  if (request.nextUrl.pathname === "/entrada") {
    return authenticated ? NextResponse.redirect(new URL("/", request.url)) : NextResponse.next();
  }

  if (!authenticated) {
    return NextResponse.redirect(new URL("/entrada", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/entrada"],
};
