import { NextResponse } from "next/server";
import { query, queryOne } from "@/lib/db/mysql";
import { uuid } from "@/lib/db/uuid";
import { CreateReflectionSchema } from "@/lib/validators";
import { getUserIdFromRequest } from "@/lib/auth/session";

export async function GET(request: Request) {
  const userId = getUserIdFromRequest(request);
  const { searchParams } = new URL(request.url);
  const limit = Math.min(parseInt(searchParams.get("limit") || "20"), 100);
  const offset = Math.max(parseInt(searchParams.get("offset") || "0"), 0);

  const [rows] = await query(
    "SELECT * FROM reflections WHERE user_id = ? ORDER BY entry_date DESC, created_at DESC LIMIT ? OFFSET ?",
    [userId, limit, offset]
  );

  return NextResponse.json(rows);
}

export async function POST(request: Request) {
  const userId = getUserIdFromRequest(request);
  const body = await request.json().catch(() => ({}));
  const parsed = CreateReflectionSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const id = uuid();
  await query(
    "INSERT INTO reflections (id, user_id, content, entry_date) VALUES (?, ?, ?, ?)",
    [id, userId, parsed.data.content, parsed.data.entry_date || new Date().toISOString().split("T")[0]]
  );

  const data = await queryOne("SELECT * FROM reflections WHERE id = ? AND user_id = ?", [id, userId]);

  return NextResponse.json(data, { status: 201 });
}
