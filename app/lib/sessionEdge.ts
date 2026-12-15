// Lokasi file: app/lib/sessionEdge.ts
import { jwtVerify } from "jose";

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

export async function verifySessionToken(
  token: string
): Promise<SessionPayload | null> {
  try {
    const secret = process.env.AUTH_JWT_SECRET;
    if (!secret || secret.length < 16) return null;

    const secretKey = new TextEncoder().encode(secret);
    const { payload } = await jwtVerify(token, secretKey);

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