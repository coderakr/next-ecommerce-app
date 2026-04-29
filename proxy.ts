import { NextResponse, type NextRequest } from "next/server";
import { auth } from "@/lib/auth";

const authRoutes = ["/auth/login", "/auth/register"];

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const session = await auth.api.getSession({
    headers: request.headers,
  });

  const isAuthRoute = authRoutes.includes(pathname);

  if (!session && !isAuthRoute) {
    return NextResponse.redirect(new URL("/home", request.url));
  }

  if (session && isAuthRoute) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/temp", "/abc", "/auth/login", "/auth/register"],
};
