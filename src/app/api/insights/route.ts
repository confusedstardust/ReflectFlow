import { NextResponse } from "next/server";
import { query, queryOne } from "@/lib/db/mysql";
import { uuid } from "@/lib/db/uuid";
import { GenerateInsightSchema } from "@/lib/validators";
import { extractInsights } from "@/lib/ai/extractor";
import { getUserIdFromRequest } from "@/lib/auth/session";

export async function POST(request: Request) {
  const userId = getUserIdFromRequest(request);
  const body = await request.json().catch(() => ({}));
  const parsed = GenerateInsightSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const { reflectionId } = parsed.data;

  // 1. Fetch the reflection (must belong to this user)
  const reflection = await queryOne<{ id: string; content: string; entry_date: string }>(
    "SELECT * FROM reflections WHERE id = ? AND user_id = ?",
    [reflectionId, userId]
  );

  if (!reflection) {
    return NextResponse.json({ error: "Reflection not found" }, { status: 404 });
  }

  // 2. Fetch recent reflections for context
  const [recentRows] = await query<{ content: string }>(
    "SELECT content FROM reflections WHERE id != ? AND user_id = ? ORDER BY entry_date DESC LIMIT 10",
    [reflectionId, userId]
  );

  // 3. Fetch tracked themes for this user
  const [trackedRows] = await query<{ name: string }>(
    "SELECT name FROM tracked_themes WHERE user_id = ? ORDER BY occurrence_count DESC",
    [userId]
  );

  // 4. Call AI
  let insight;
  try {
    insight = await extractInsights(
      reflection.content,
      (recentRows || []).map((r) => r.content),
      (trackedRows || []).map((t) => t.name)
    );
  } catch (error) {
    console.error("AI extraction failed:", error);
    return NextResponse.json(
      { error: "AI insight generation failed. Please try again." },
      { status: 500 }
    );
  }

  // 5. Store ai_insights
  const insightId = uuid();
  await query(
    `INSERT INTO ai_insights (id, reflection_id, user_id, patterns, themes, emotional_vocab, prompts, summary)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE
       patterns = VALUES(patterns), themes = VALUES(themes),
       emotional_vocab = VALUES(emotional_vocab), prompts = VALUES(prompts),
       summary = VALUES(summary)`,
    [
      insightId, reflectionId, userId,
      JSON.stringify(insight.patterns), JSON.stringify(insight.themes),
      JSON.stringify(insight.emotional_vocabulary), JSON.stringify(insight.prompts),
      insight.summary || null,
    ]
  );

  const storedInsight = await queryOne(
    "SELECT * FROM ai_insights WHERE id = ?",
    [insightId]
  );

  // 6. Store emotional state
  await query(
    `INSERT INTO emotional_states (id, reflection_id, user_id, primary_emotion, intensity, valence, entry_date)
     VALUES (?, ?, ?, ?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE
       primary_emotion = VALUES(primary_emotion), intensity = VALUES(intensity),
       valence = VALUES(valence)`,
    [
      uuid(), reflectionId, userId,
      insight.primary_emotion, insight.primary_intensity,
      insight.primary_valence, reflection.entry_date,
    ]
  );

  // 7. Upsert tracked themes
  const today = new Date().toISOString().split("T")[0];
  for (const theme of insight.themes) {
    const existing = await queryOne<{ occurrence_count: number }>(
      "SELECT occurrence_count FROM tracked_themes WHERE name = ? AND user_id = ?",
      [theme.name, userId]
    );

    if (existing) {
      await query(
        "UPDATE tracked_themes SET occurrence_count = ?, last_seen = ?, updated_at = CURRENT_TIMESTAMP WHERE name = ? AND user_id = ?",
        [existing.occurrence_count + 1, today, theme.name, userId]
      );
    } else {
      await query(
        "INSERT INTO tracked_themes (id, user_id, name, first_seen, last_seen, occurrence_count) VALUES (?, ?, ?, ?, ?, 1)",
        [uuid(), userId, theme.name, today, today]
      );
    }
  }

  return NextResponse.json(storedInsight, { status: 201 });
}
