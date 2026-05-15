import { NextResponse } from "next/server";
import { query } from "@/lib/db/mysql";
import { uuid } from "@/lib/db/uuid";
import { sessionCookie } from "@/lib/auth/session";

export async function POST() {
  const id = uuid();
  const guestName = `guest_${Date.now()}`;

  await query(
    "INSERT INTO users (id, username, password_hash, role) VALUES (?, ?, '', 'guest')",
    [id, guestName]
  );

  const response = NextResponse.json({ success: true });
  response.headers.set(
    "Set-Cookie",
    sessionCookie({ userId: id, role: "guest" })
  );
  return response;
}
