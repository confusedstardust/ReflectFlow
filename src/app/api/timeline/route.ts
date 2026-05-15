import { NextResponse } from "next/server";
import { query, queryOne } from "@/lib/db/mysql";
import { getUserIdFromRequest } from "@/lib/auth/session";

export async function GET(request: Request) {
  const userId = getUserIdFromRequest(request);
  const { searchParams } = new URL(request.url);
  const range = parseInt(searchParams.get("range") || "30");

  const since = new Date();
  since.setDate(since.getDate() - range);
  const sinceStr = since.toISOString().split("T")[0];

  const [emotionTrend] = await query(
    "SELECT entry_date, primary_emotion, intensity, valence FROM emotional_states WHERE user_id = ? AND entry_date >= ? ORDER BY entry_date ASC",
    [userId, sinceStr]
  );

  const [themeFrequencies] = await query(
    "SELECT name, category, first_seen, last_seen, occurrence_count FROM tracked_themes WHERE user_id = ? ORDER BY occurrence_count DESC",
    [userId]
  );

  const [weeklyData] = await query<{ entry_date: string }>(
    "SELECT entry_date FROM reflections WHERE user_id = ? AND entry_date >= ? ORDER BY entry_date ASC",
    [userId, sinceStr]
  );

  const weekMap = new Map<string, { count: number }>();
  (weeklyData || []).forEach((r) => {
    const d = new Date(r.entry_date);
    const dayOfWeek = d.getUTCDay();
    const monday = new Date(d);
    monday.setUTCDate(d.getUTCDate() - ((dayOfWeek + 6) % 7));
    const weekKey = monday.toISOString().split("T")[0];
    if (!weekMap.has(weekKey)) weekMap.set(weekKey, { count: 0 });
    weekMap.get(weekKey)!.count++;
  });

  const weeklySummaries = Array.from(weekMap.entries())
    .map(([weekStart, data]) => ({
      weekStart,
      reflectionCount: data.count,
      dominantTheme: "",
    }))
    .sort((a, b) => b.weekStart.localeCompare(a.weekStart));

  for (const summary of weeklySummaries) {
    const weekEnd = new Date(summary.weekStart);
    weekEnd.setDate(weekEnd.getDate() + 6);
    const row = await queryOne<{ primary_emotion: string }>(
      "SELECT primary_emotion FROM emotional_states WHERE user_id = ? AND entry_date >= ? AND entry_date <= ? LIMIT 1",
      [userId, summary.weekStart, weekEnd.toISOString().split("T")[0]]
    );
    summary.dominantTheme = row?.primary_emotion || "";
  }

  return NextResponse.json({
    emotionTrend: emotionTrend || [],
    themeFrequencies: (themeFrequencies || []).map((t: any) => ({
      name: t.name,
      count: t.occurrence_count,
      category: t.category,
      first_seen: t.first_seen,
      last_seen: t.last_seen,
    })),
    weeklySummaries,
  });
}
