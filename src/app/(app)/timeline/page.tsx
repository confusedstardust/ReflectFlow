import { query } from "@/lib/db/mysql";
import { getSession } from "@/lib/auth/session";
import { serverT } from "@/lib/i18n/server-t";
import { FadeIn } from "@/components/shared/fade-in";
import { EmotionTrendChart } from "@/features/timeline/components/emotion-trend-chart";
import { FrequencyChart } from "@/features/timeline/components/frequency-chart";
import { WeeklySummaryList } from "@/features/timeline/components/weekly-summary";

export default async function TimelinePage() {
  const session = await getSession();
  const userId = session?.userId;
  if (!userId) throw new Error("Not authenticated");

  const t = await serverT();

  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  const sinceStr = thirtyDaysAgo.toISOString().split("T")[0];

  const [emotionTrend] = await query(
    "SELECT entry_date, primary_emotion, intensity, valence FROM emotional_states WHERE user_id = ? AND entry_date >= ? ORDER BY entry_date ASC",
    [userId, sinceStr]
  );

  const [themeFrequencies] = await query(
    "SELECT name, occurrence_count FROM tracked_themes WHERE user_id = ? ORDER BY occurrence_count DESC",
    [userId]
  );

  const [weeklyData] = await query<{ entry_date: string }>(
    "SELECT entry_date FROM reflections WHERE user_id = ? AND entry_date >= ? ORDER BY entry_date ASC",
    [userId, sinceStr]
  );

  const weekMap = new Map<string, number>();
  (weeklyData || []).forEach((r) => {
    const d = new Date(r.entry_date);
    const dayOfWeek = d.getUTCDay();
    const monday = new Date(d);
    monday.setUTCDate(d.getUTCDate() - ((dayOfWeek + 6) % 7));
    const weekKey = monday.toISOString().split("T")[0];
    weekMap.set(weekKey, (weekMap.get(weekKey) || 0) + 1);
  });

  const weeklySummaries = Array.from(weekMap.entries())
    .map(([weekStart, count]) => ({
      weekStart,
      reflectionCount: count,
      dominantTheme: t("api.notAnalyzed"),
    }))
    .sort((a, b) => b.weekStart.localeCompare(a.weekStart));

  return (
    <FadeIn className="max-w-3xl mx-auto space-y-8 pb-20">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-calm-text mb-2">
          {t("timeline.pageTitle")}
        </h1>
        <p className="text-sm text-calm-muted">
          {t("timeline.pageDesc")}
        </p>
      </div>

      <EmotionTrendChart data={emotionTrend || []} />

      <FrequencyChart
        data={(themeFrequencies || []).map((f: any) => ({
          name: f.name,
          count: f.occurrence_count,
        }))}
      />

      <WeeklySummaryList summaries={weeklySummaries} />
    </FadeIn>
  );
}
