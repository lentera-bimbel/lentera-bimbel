// Lokasi file: app/api/auth/login/route.ts
import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/app/lib/supabaseAdmin";
import {
  SESSION_COOKIE_NAME,
  UserRole,
  getDashboardPath,
  signSessionToken,
  verifyPassword,
} from "@/app/lib/authUtils";

const INVALID_CREDENTIALS_MSG =
  "Data login tidak sesuai. Periksa kembali nama lengkap, tanggal lahir, dan sandi Anda.";
const INACTIVE_ACCOUNT_MSG =
  "Akun Anda belum aktif atau sedang menunggu persetujuan admin.";

function normalizeName(name: string): string {
  return name.trim().replace(/\s+/g, " ").toLowerCase();
}

export async function POST(request: NextRequest) {
  try {
    if (!supabaseAdmin) {
      return NextResponse.json(
        {
          success: false,
          message: "Konfigurasi server database belum lengkap.",
        },
        { status: 500 }
      );
    }

    const body = await request.json();
    const namaLengkap =
      typeof body.nama_lengkap === "string" ? body.nama_lengkap : "";
    const tanggalLahir =
      typeof body.tanggal_lahir === "string" ? body.tanggal_lahir.trim() : "";
    const password = typeof body.password === "string" ? body.password : "";

    if (!namaLengkap.trim() || !tanggalLahir || !password) {
      return NextResponse.json(
        { success: false, message: INVALID_CREDENTIALS_MSG },
        { status: 400 }
      );
    }

    // 1. Cari user berdasarkan tanggal_lahir yang cocok persis
    const { data: users, error } = await supabaseAdmin
      .from("users")
      .select(
        "id, nama_lengkap, tanggal_lahir, role, status, password_hash, wajib_ganti_sandi"
      )
      .eq("tanggal_lahir", tanggalLahir);

    if (error || !users || users.length === 0) {
      return NextResponse.json(
        { success: false, message: INVALID_CREDENTIALS_MSG },
        { status: 401 }
      );
    }

    // 2. Cocokkan nama_lengkap secara case-insensitive & trimmed
    const targetName = normalizeName(namaLengkap);
    const matchedUser = users.find(
      (u) => normalizeName(u.nama_lengkap) === targetName
    );

    if (!matchedUser) {
      return NextResponse.json(
        { success: false, message: INVALID_CREDENTIALS_MSG },
        { status: 401 }
      );
    }

    // 3. Verifikasi PIN / Kata Sandi terhadap password_hash
    const isPasswordValid = await verifyPassword(
      password,
      matchedUser.password_hash
    );

    if (!isPasswordValid) {
      return NextResponse.json(
        { success: false, message: INVALID_CREDENTIALS_MSG },
        { status: 401 }
      );
    }

    // 4. Periksa apakah status akun sudah aktif / approved
    const normalizedStatus = (matchedUser.status || "").trim().toLowerCase();
    if (normalizedStatus !== "aktif" && normalizedStatus !== "approved") {
      return NextResponse.json(
        { success: false, message: INACTIVE_ACCOUNT_MSG },
        { status: 403 }
      );
    }

    const wajibGantiSandi = Boolean(matchedUser.wajib_ganti_sandi);
    const role = matchedUser.role as UserRole;

    // Buat token sesi JWT & simpan di HTTP-only Cookie
    const token = await signSessionToken({
      userId: matchedUser.id,
      nama_lengkap: matchedUser.nama_lengkap,
      role,
      wajib_ganti_sandi: wajibGantiSandi,
    });

    const response = NextResponse.json({
      success: true,
      wajib_ganti_sandi: wajibGantiSandi,
      role,
      nama_lengkap: matchedUser.nama_lengkap,
      redirectUrl: getDashboardPath(role),
    });

    response.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24, // 24 jam
    });

    return response;
  } catch (err) {
    console.error("Login API error:", err);
    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan pada server saat memproses login.",
      },
      { status: 500 }
    );
  }
}