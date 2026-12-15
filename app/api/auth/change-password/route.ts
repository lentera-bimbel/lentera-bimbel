// Lokasi file: app/api/auth/change-password/route.ts
import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/app/lib/supabaseAdmin";
import {
  SESSION_COOKIE_NAME,
  UserRole,
  getDashboardPath,
  hashPassword,
  signSessionToken,
  validateNewPassword,
  verifyPassword,
  verifySessionToken,
} from "@/app/lib/authUtils";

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

    const sessionCookie = request.cookies.get(SESSION_COOKIE_NAME)?.value;
    if (!sessionCookie) {
      return NextResponse.json(
        {
          success: false,
          message: "Sesi login tidak ditemukan. Silakan masuk kembali.",
        },
        { status: 401 }
      );
    }

    const session = await verifySessionToken(sessionCookie);
    if (!session) {
      return NextResponse.json(
        {
          success: false,
          message: "Sesi login telah berakhir. Silakan masuk kembali.",
        },
        { status: 401 }
      );
    }

    const body = await request.json();
    const newPassword =
      typeof body.new_password === "string" ? body.new_password : "";
    const confirmPassword =
      typeof body.confirm_password === "string" ? body.confirm_password : "";

    const validation = validateNewPassword(newPassword, confirmPassword);
    if (!validation.valid) {
      return NextResponse.json(
        { success: false, message: validation.message },
        { status: 400 }
      );
    }

    const { data: user, error: fetchError } = await supabaseAdmin
      .from("users")
      .select("id, nama_lengkap, role, status, password_hash")
      .eq("id", session.userId)
      .single();

    if (fetchError || !user) {
      return NextResponse.json(
        { success: false, message: "Data akun tidak ditemukan." },
        { status: 404 }
      );
    }

    const normalizedStatus = (user.status || "").trim().toLowerCase();
    if (normalizedStatus !== "aktif" && normalizedStatus !== "approved") {
      return NextResponse.json(
        {
          success: false,
          message: "Akun Anda berstatus nonaktif. Hubungi admin.",
        },
        { status: 403 }
      );
    }

    const isSameAsOld = await verifyPassword(newPassword, user.password_hash);
    if (isSameAsOld) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Kata sandi baru tidak boleh sama dengan PIN sementara sebelumnya.",
        },
        { status: 400 }
      );
    }

    const newPasswordHash = await hashPassword(newPassword);

    const { error: updateError } = await supabaseAdmin
      .from("users")
      .update({
        password_hash: newPasswordHash,
        wajib_ganti_sandi: false,
      })
      .eq("id", user.id);

    if (updateError) {
      throw updateError;
    }

    const role = user.role as UserRole;

    const updatedToken = await signSessionToken({
      userId: user.id,
      nama_lengkap: user.nama_lengkap,
      role,
      wajib_ganti_sandi: false,
    });

    const response = NextResponse.json({
      success: true,
      role,
      redirectUrl: getDashboardPath(role),
    });

    response.cookies.set(SESSION_COOKIE_NAME, updatedToken, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24,
    });

    return response;
  } catch (err) {
    console.error("Change password API error:", err);
    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan saat menyimpan kata sandi baru.",
      },
      { status: 500 }
    );
  }
}