import { NextResponse } from "next/server";
import { query, queryOne } from "@/lib/db/mysql";
import { uuid } from "@/lib/db/uuid";
import { UpdateReflectionSchema } from "@/lib/validators";
import { getUserIdFromRequest } from "@/lib/auth/session";

function buildJoinedQuery(userIdParam: boolean) {
  const userClause = userIdParam ? "AND r.user_id = ?" : "";
  return `SELECT r.*,
            ai.id as ai_id, ai.reflection_id as ai_reflection_id, ai.patterns, ai.themes,
            ai.emotional_vocab, ai.prompts, ai.summary as ai_summary, ai.created_at as ai_created_at,
            i.id as interp_id, i.content as interp_content, i.created_at as interp_created_at, i.updated_at as interp_updated_at
     FROM reflections r
     LEFT JOIN ai_insights ai ON ai.reflection_id = r.id
     LEFT JOIN interpretations i ON i.reflection_id = r.id
     WHERE r.id = ? ${userClause}`;
}

function reshapeJoined(row: Record<string, unknown>, id: string) {
  return {
    id: row.id,
    content: row.content,
    entry_date: row.entry_date,
    created_at: row.created_at,
    updated_at: row.updated_at,
    ai_insights: row.ai_id ? [{
      id: row.ai_id, reflection_id: row.ai_reflection_id,
      patterns: row.patterns, themes: row.themes,
      emotional_vocab: row.emotional_vocab, prompts: row.prompts,
      summary: row.ai_summary, created_at: row.ai_created_at,
    }] : [],
    interpretations: row.interp_id ? [{
      id: row.interp_id, reflection_id: id,
      content: row.interp_content,
      created_at: row.interp_created_at, updated_at: row.interp_updated_at,
    }] : [],
  };
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const userId = getUserIdFromRequest(request);
  const { id } = await params;

  const sql = buildJoinedQuery(true);
  const [reflections] = await query(sql, [id, userId]);

  if (!reflections.length) {
    return NextResponse.json({ error: "Reflection not found" }, { status: 404 });
  }

  return NextResponse.json(reshapeJoined(reflections[0] as Record<string, unknown>, id));
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const userId = getUserIdFromRequest(request);
  const { id } = await params;
  const body = await request.json().catch(() => ({}));
  const parsed = UpdateReflectionSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  // Verify ownership
  const owned = await queryOne("SELECT id FROM reflections WHERE id = ? AND user_id = ?", [id, userId]);
  if (!owned) {
    return NextResponse.json({ error: "Reflection not found" }, { status: 404 });
  }

  if (parsed.data.interpretation) {
    await query(
      `INSERT INTO interpretations (id, reflection_id, user_id, content) VALUES (?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE content = VALUES(content), updated_at = CURRENT_TIMESTAMP`,
      [uuid(), id, userId, parsed.data.interpretation]
    );
  }

  if (parsed.data.content) {
    await query(
      "UPDATE reflections SET content = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ? AND user_id = ?",
      [parsed.data.content, id, userId]
    );
  }

  const sql = buildJoinedQuery(true);
  const data = await queryOne(sql, [id, userId]);

  if (!data) {
    return NextResponse.json({ error: "Reflection not found" }, { status: 404 });
  }

  return NextResponse.json(reshapeJoined(data as Record<string, unknown>, id));
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const userId = getUserIdFromRequest(request);
  const { id } = await params;

  await query("DELETE FROM reflections WHERE id = ? AND user_id = ?", [id, userId]);

  return NextResponse.json({ success: true });
}
