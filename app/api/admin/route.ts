// Lokasi file: app/api/admin/users/route.ts
import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/app/lib/supabaseAdmin";
import {
  SESSION_COOKIE_NAME,
  UserRole,
  generateRandomPin,
  hashPassword,
  verifySessionToken,
} from "@/app/lib/authUtils";

const VALID_ROLES: UserRole[] = [
  "owner",
  "academic",
  "tentor",
  "siswa",
  "admin",
  "finance",
  "marketing",
  "creative",
];

async function authorizeAdminOrOwner(request: NextRequest) {
  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;

  const session = await verifySessionToken(token);
  if (!session || session.wajib_ganti_sandi) return null;

  if (session.role !== "owner" && session.role !== "admin") {
    return null;
  }

  return session;
}

export async function GET(request: NextRequest) {
  try {
    const session = await authorizeAdminOrOwner(request);
    if (!session) {
      return NextResponse.json(
        { success: false, message: "Akses ditolak." },
        { status: 403 }
      );
    }

    if (!supabaseAdmin) {
      return NextResponse.json(
        { success: false, message: "Database server belum dikonfigurasi." },
        { status: 500 }
      );
    }

    const { data, error } = await supabaseAdmin
      .from("users")
      .select(
        "id, nama_lengkap, tanggal_lahir, role, status, wajib_ganti_sandi"
      )
      .order("nama_lengkap", { ascending: true });

    if (error) throw error;

    return NextResponse.json({
      success: true,
      users: data || [],
      currentUser: {
        userId: session.userId,
        role: session.role,
      },
    });
  } catch (err) {
    console.error("GET /api/admin/users error:", err);
    return NextResponse.json(
      { success: false, message: "Gagal memuat daftar akun pengguna." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await authorizeAdminOrOwner(request);
    if (!session) {
      return NextResponse.json(
        { success: false, message: "Akses ditolak." },
        { status: 403 }
      );
    }

    if (!supabaseAdmin) {
      return NextResponse.json(
        { success: false, message: "Database server belum dikonfigurasi." },
        { status: 500 }
      );
    }

    const body = await request.json();
    const action = typeof body.action === "string" ? body.action : "";

    // 1. BUAT AKUN BARU + PIN DEFAULT 6 DIGIT ACAK
    if (action === "create") {
      const namaLengkap =
        typeof body.nama_lengkap === "string"
          ? body.nama_lengkap.trim().replace(/\s+/g, " ")
          : "";
      const tanggalLahir =
        typeof body.tanggal_lahir === "string" ? body.tanggal_lahir.trim() : "";
      const role = typeof body.role === "string" ? body.role.trim() : "";

      if (!namaLengkap || !tanggalLahir || !VALID_ROLES.includes(role as UserRole)) {
        return NextResponse.json(
          {
            success: false,
            message: "Nama lengkap, tanggal lahir, dan role wajib diisi dengan benar.",
          },
          { status: 400 }
        );
      }

      // Admin tidak diperbolehkan membuat akun dengan role owner
      if (session.role === "admin" && role === "owner") {
        return NextResponse.json(
          {
            success: false,
            message: "Hanya Owner yang dapat membuat akun dengan peran Owner.",
          },
          { status: 403 }
        );
      }

      // Cek duplikasi nama + tanggal lahir
      const { data: existingUsers } = await supabaseAdmin
        .from("users")
        .select("id, nama_lengkap")
        .eq("tanggal_lahir", tanggalLahir);

      const isDuplicate = (existingUsers || []).some(
        (u) =>
          u.nama_lengkap.trim().replace(/\s+/g, " ").toLowerCase() ===
          namaLengkap.toLowerCase()
      );

      if (isDuplicate) {
        return NextResponse.json(
          {
            success: false,
            message:
              "Akun dengan kombinasi Nama Lengkap dan Tanggal Lahir tersebut sudah terdaftar.",
          },
          { status: 409 }
        );
      }

      const temporaryPin = generateRandomPin();
      const passwordHash = await hashPassword(temporaryPin);

      const { data: createdUser, error: insertError } = await supabaseAdmin
        .from("users")
        .insert([
          {
            nama_lengkap: namaLengkap,
            tanggal_lahir: tanggalLahir,
            role,
            status: "aktif",
            password_hash: passwordHash,
            wajib_ganti_sandi: true,
          },
        ])
        .select(
          "id, nama_lengkap, tanggal_lahir, role, status, wajib_ganti_sandi"
        )
        .single();

      if (insertError) throw insertError;

      return NextResponse.json({
        success: true,
        message: "Akun berhasil dibuat dan diaktifkan.",
        user: createdUser,
        temporaryPin,
      });
    }

    // 2. ACC AKUN PENDING ATAU RESET SANDI (GENERATE PIN BARU)
    if (action === "approve" || action === "reset-pin") {
      const targetUserId =
        typeof body.user_id === "string" ? body.user_id.trim() : "";

      if (!targetUserId) {
        return NextResponse.json(
          { success: false, message: "ID akun tidak valid." },
          { status: 400 }
        );
      }

      const { data: targetUser, error: fetchError } = await supabaseAdmin
        .from("users")
        .select("id, nama_lengkap, tanggal_lahir, role, status")
        .eq("id", targetUserId)
        .single();

      if (fetchError || !targetUser) {
        return NextResponse.json(
          { success: false, message: "Akun tidak ditemukan." },
          { status: 404 }
        );
      }

      if (session.role === "admin" && targetUser.role === "owner") {
        return NextResponse.json(
          {
            success: false,
            message: "Admin tidak memiliki izin mengubah akun Owner.",
          },
          { status: 403 }
        );
      }

      const temporaryPin = generateRandomPin();
      const passwordHash = await hashPassword(temporaryPin);

      const { data: updatedUser, error: updateError } = await supabaseAdmin
        .from("users")
        .update({
          status: "aktif",
          password_hash: passwordHash,
          wajib_ganti_sandi: true,
        })
        .eq("id", targetUserId)
        .select(
          "id, nama_lengkap, tanggal_lahir, role, status, wajib_ganti_sandi"
        )
        .single();

      if (updateError) throw updateError;

      return NextResponse.json({
        success: true,
        message:
          action === "approve"
            ? "Akun berhasil di-ACC dengan PIN sementara baru."
            : "Kata sandi berhasil di-reset ke PIN sementara baru.",
        user: updatedUser,
        temporaryPin,
      });
    }

    // 3. AKTIFKAN / NONAKTIFKAN AKUN
    if (action === "toggle-status") {
      const targetUserId =
        typeof body.user_id === "string" ? body.user_id.trim() : "";

      if (!targetUserId || targetUserId === session.userId) {
        return NextResponse.json(
          {
            success: false,
            message: "Tidak dapat mengubah status akun yang sedang digunakan.",
          },
          { status: 400 }
        );
      }

      const { data: targetUser, error: fetchError } = await supabaseAdmin
        .from("users")
        .select("id, role, status")
        .eq("id", targetUserId)
        .single();

      if (fetchError || !targetUser) {
        return NextResponse.json(
          { success: false, message: "Akun tidak ditemukan." },
          { status: 404 }
        );
      }

      if (targetUser.role === "owner") {
        return NextResponse.json(
          {
            success: false,
            message: "Status akun Owner tidak dapat dinonaktifkan.",
          },
          { status: 403 }
        );
      }

      const currentStatus = (targetUser.status || "").toLowerCase();
      const nextStatus =
        currentStatus === "aktif" || currentStatus === "approved"
          ? "nonaktif"
          : "aktif";

      const { data: updatedUser, error: updateError } = await supabaseAdmin
        .from("users")
        .update({ status: nextStatus })
        .eq("id", targetUserId)
        .select(
          "id, nama_lengkap, tanggal_lahir, role, status, wajib_ganti_sandi"
        )
        .single();

      if (updateError) throw updateError;

      return NextResponse.json({
        success: true,
        message: `Status akun diubah menjadi ${nextStatus}.`,
        user: updatedUser,
      });
    }

    return NextResponse.json(
      { success: false, message: "Aksi tidak dikenali." },
      { status: 400 }
    );
  } catch (err) {
    console.error("POST /api/admin/users error:", err);
    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan server saat memproses data akun.",
      },
      { status: 500 }
    );
  }
}