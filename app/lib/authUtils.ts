// Lokasi file: app/lib/authUtils.ts
import bcrypt from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";
import { randomInt } from "crypto";

export type UserRole =
  | "owner"
  | "academic"
  | "tentor"
  | "siswa"
  | "admin"
  | "finance"
  | "marketing"
  | "creative";

export const ROLE_DASHBOARD_MAP: Record<UserRole, string> = {
  owner: "/dashboard/owner",
  academic: "/dashboard/academic",
  tentor: "/dashboard/tentor",
  siswa: "/dashboard/siswa",
  admin: "/dashboard/admin",
  finance: "/dashboard/finance",
  marketing: "/dashboard/marketing",
  creative: "/dashboard/creative",
};

export function getDashboardPath(role: string): string {
  if (role in ROLE_DASHBOARD_MAP) {
    return ROLE_DASHBOARD_MAP[role as UserRole];
  }
  return "/";
}

export const SESSION_COOKIE_NAME = "lentera_session";

export interface SessionPayload {
  userId: string;
  nama_lengkap: string;
  role: UserRole;
  wajib_ganti_sandi: boolean;
}

function getJwtSecretKey(): Uint8Array {
  const secret = process.env.AUTH_JWT_SECRET;
  if (!secret || secret.length < 16) {
    throw new Error(
      "AUTH_JWT_SECRET belum diatur atau terlalu pendek di .env.local"
    );
  }
  return new TextEncoder().encode(secret);
}

export async function signSessionToken(
  payload: SessionPayload
): Promise<string> {
  return await new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("24h")
    .sign(getJwtSecretKey());
}

export async function verifySessionToken(
  token: string
): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getJwtSecretKey());
    if (
      typeof payload.userId === "string" &&
      typeof payload.nama_lengkap === "string" &&
      typeof payload.role === "string" &&
      typeof payload.wajib_ganti_sandi === "boolean"
    ) {
      return {
        userId: payload.userId,
        nama_lengkap: payload.nama_lengkap,
        role: payload.role as UserRole,
        wajib_ganti_sandi: payload.wajib_ganti_sandi,
      };
    }
    return null;
  } catch {
    return null;
  }
}

export async function hashPassword(plainText: string): Promise<string> {
  const salt = await bcrypt.genSalt(10);
  return await bcrypt.hash(plainText, salt);
}

export async function verifyPassword(
  plainText: string,
  passwordHash: string
): Promise<boolean> {
  return await bcrypt.compare(plainText, passwordHash);
}

/**
 * Menghasilkan PIN 6 digit acak yang tidak seragam (bukan 111111, 222222, dst.)
 * dan bukan urutan sederhana (123456 / 654321).
 */
export function generateRandomPin(): string {
  const forbiddenSequences = new Set([
    "012345",
    "123456",
    "234567",
    "345678",
    "456789",
    "987654",
    "876543",
    "765432",
    "654321",
    "543210",
  ]);

  let pin = "";
  do {
    pin = randomInt(100000, 1000000).toString();
  } while (/^(\d)\1{5}$/.test(pin) || forbiddenSequences.has(pin));

  return pin;
}

/**
 * Validasi aturan kata sandi baru (minimal 8 karakter, 1 huruf besar, 1 huruf kecil, 1 angka).
 */
export function validateNewPassword(
  newPassword: string,
  confirmPassword: string
): { valid: boolean; message?: string } {
  if (!newPassword || newPassword.length < 8) {
    return {
      valid: false,
      message: "Kata sandi baru wajib minimal 8 karakter.",
    };
  }
  if (!/[A-Z]/.test(newPassword)) {
    return {
      valid: false,
      message: "Kata sandi baru wajib mengandung minimal 1 huruf besar (A-Z).",
    };
  }
  if (!/[a-z]/.test(newPassword)) {
    return {
      valid: false,
      message: "Kata sandi baru wajib mengandung minimal 1 huruf kecil (a-z).",
    };
  }
  if (!/[0-9]/.test(newPassword)) {
    return {
      valid: false,
      message: "Kata sandi baru wajib mengandung minimal 1 angka (0-9).",
    };
  }
  if (newPassword !== confirmPassword) {
    return {
      valid: false,
      message: "Konfirmasi kata sandi tidak cocok.",
    };
  }

  return { valid: true };
}