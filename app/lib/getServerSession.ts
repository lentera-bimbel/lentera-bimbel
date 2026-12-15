// Lokasi file: app/lib/getServerSession.ts
import { cookies } from "next/headers";
import {
  SESSION_COOKIE_NAME,
  SessionPayload,
  verifySessionToken,
} from "./sessionEdge";

export async function getServerSession(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;
  return await verifySessionToken(token);
}