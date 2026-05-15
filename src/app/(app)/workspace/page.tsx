import { query, queryOne } from "@/lib/db/mysql";
import { getSession } from "@/lib/auth/session";
import { WorkspaceClient } from "@/features/workspace/components/workspace-client";
import type { Pattern, Theme, EmotionalWord, ReflectionPrompt } from "@/types/supabase";

export default async function WorkspacePage() {
  const session = await getSession();
  const userId = session?.userId;
  if (!userId) throw new Error("Not authenticated");

  const [recentRows] = await query(
    "SELECT * FROM reflections WHERE user_id = ? ORDER BY entry_date DESC LIMIT 10",
    [userId]
  );

  const today = new Date().toISOString().split("T")[0];
  const row = await queryOne(
    `SELECT r.*,
            ai.id as ai_id, ai.reflection_id as ai_reflection_id, ai.patterns, ai.themes,
            ai.emotional_vocab, ai.prompts, ai.summary as ai_summary, ai.created_at as ai_created_at,
            i.id as interp_id, i.content as interp_content, i.created_at as interp_created_at, i.updated_at as interp_updated_at
     FROM reflections r
     LEFT JOIN ai_insights ai ON ai.reflection_id = r.id
     LEFT JOIN interpretations i ON i.reflection_id = r.id
     WHERE r.entry_date = ? AND r.user_id = ?
     ORDER BY r.created_at DESC
     LIMIT 1`,
    [today, userId]
  );

  const todayReflection = row ? reshapeJoined(row as Record<string, unknown>) : null;

  return (
    <WorkspaceClient
      todayReflection={todayReflection}
      recentReflections={recentRows || []}
    />
  );
}

function reshapeJoined(row: Record<string, unknown>) {
  return {
    id: row.id as string,
    content: row.content as string,
    entry_date: row.entry_date as string,
    created_at: row.created_at as string,
    updated_at: row.updated_at as string,
    ai_insights: row.ai_id ? [{
      id: row.ai_id as string,
      reflection_id: row.ai_reflection_id as string,
      patterns: (row.patterns as Pattern[]) || [],
      themes: (row.themes as Theme[]) || [],
      emotional_vocab: (row.emotional_vocab as EmotionalWord[]) || [],
      prompts: (row.prompts as ReflectionPrompt[]) || [],
      summary: row.ai_summary as string | null,
      created_at: row.ai_created_at as string,
    }] : null,
    interpretations: row.interp_id ? [{
      id: row.interp_id as string,
      reflection_id: row.id as string,
      content: row.interp_content as string,
      created_at: row.interp_created_at as string,
      updated_at: row.interp_updated_at as string,
    }] : null,
  };
}
