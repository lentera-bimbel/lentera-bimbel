// Lokasi file: middleware.ts (di root proyek, sejajar dengan folder app)
import { NextRequest, NextResponse } from "next/server";
import {
  SESSION_COOKIE_NAME,
  getDashboardPath,
  verifySessionToken,
} from "./app/lib/sessionEdge";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (!pathname.startsWith("/dashboard")) {
    return NextResponse.next();
  }

  const sessionCookie = request.cookies.get(SESSION_COOKIE_NAME)?.value;

  // 1. Belum login -> arahkan ke halaman utama & buka pop-up login
  if (!sessionCookie) {
    const loginUrl = new URL("/", request.url);
    loginUrl.searchParams.set("login", "1");
    return NextResponse.redirect(loginUrl);
  }

  const session = await verifySessionToken(sessionCookie);

  // 2. Token tidak valid atau kedaluwarsa -> hapus cookie & minta login ulang
  if (!session) {
    const loginUrl = new URL("/", request.url);
    loginUrl.searchParams.set("login", "1");
    const response = NextResponse.redirect(loginUrl);
    response.cookies.delete(SESSION_COOKIE_NAME);
    return response;
  }

  // 3. Wajib ganti sandi pertama kali -> tahan akses dashboard
  if (session.wajib_ganti_sandi) {
    const changePassUrl = new URL("/", request.url);
    changePassUrl.searchParams.set("forceChangePassword", "1");
    return NextResponse.redirect(changePassUrl);
  }

  // 4. Kunci akses lintas role -> arahkan ke dashboard sesuai role masing-masing
  const allowedDashboard = getDashboardPath(session.role);
  if (
    pathname === "/dashboard" ||
    !pathname.startsWith(allowedDashboard)
  ) {
    return NextResponse.redirect(new URL(allowedDashboard, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};