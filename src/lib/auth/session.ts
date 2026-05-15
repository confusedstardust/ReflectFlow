import { cookies } from "next/headers";

export interface Session {
  userId: string;
  role: "user" | "guest";
}

const COOKIE_NAME = "reflectflow_session";

export async function getSession(): Promise<Session | null> {
  const jar = await cookies();
  const raw = jar.get(COOKIE_NAME)?.value;
  if (!raw) return null;
  try {
    const session = JSON.parse(raw) as Session;
    if (!session.userId || !session.role) return null;
    return session;
  } catch {
    return null;
  }
}

/** Extract userId from the raw Cookie header (for API routes) */
export function getUserIdFromRequest(request: Request): string {
  const cookieHeader = request.headers.get("cookie") || "";
  const match = cookieHeader.match(/reflectflow_session=([^;]+)/);
  if (!match) throw new Error("Not authenticated");
  const decoded = decodeURIComponent(match[1]);
  const session = JSON.parse(decoded) as Session;
  if (!session.userId) throw new Error("Not authenticated");
  return session.userId;
}

export function sessionCookie(session: Session): string {
  const maxAge = session.role === "user" ? "Max-Age=2592000" : "";
  return `${COOKIE_NAME}=${encodeURIComponent(JSON.stringify(session))}; Path=/; HttpOnly; SameSite=Lax; ${maxAge}`.trim();
}

export function clearSessionCookie(): string {
  return `${COOKIE_NAME}=; Path=/; Max-Age=0`;
}
