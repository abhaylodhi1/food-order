import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export function middleware(req) {
  const token = req.cookies.get("token")?.value;
  const path = req.nextUrl.pathname;

  if (!token) {
    if (path.startsWith("/dashboard")) {
      return NextResponse.redirect(new URL("/user/login", req.url));
    }
    return NextResponse.next();
  }

  const user = jwt.verify(token, process.env.JWT_SECRET);

  if (path.startsWith("/dashboard/admin") && user.role !== "ADMIN") {
    return NextResponse.redirect(new URL("/dashboard/merchant", req.url));
  }

  if (path.startsWith("/dashboard/merchant") && user.role === "USER") {
    return NextResponse.redirect(new URL("/user/home", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
