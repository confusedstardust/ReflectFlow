import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { query, queryOne } from "@/lib/db/mysql";
import { uuid } from "@/lib/db/uuid";
import { RegisterSchema } from "@/lib/validators";
import { sessionCookie } from "@/lib/auth/session";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const parsed = RegisterSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const { username, password } = parsed.data;

  const existing = await queryOne<{ id: string }>(
    "SELECT id FROM users WHERE username = ?",
    [username]
  );
  if (existing) {
    return NextResponse.json({ error: "username_taken" }, { status: 409 });
  }

  const id = uuid();
  const hash = await bcrypt.hash(password, 10);

  await query(
    "INSERT INTO users (id, username, password_hash, role) VALUES (?, ?, ?, 'user')",
    [id, username, hash]
  );

  const response = NextResponse.json({ success: true }, { status: 201 });
  response.headers.set(
    "Set-Cookie",
    sessionCookie({ userId: id, role: "user" })
  );
  return response;
}
