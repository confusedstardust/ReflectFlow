import { query } from "@/lib/db/mysql";
import { getSession } from "@/lib/auth/session";
import { serverT } from "@/lib/i18n/server-t";
import { FadeIn } from "@/components/shared/fade-in";
import { StaggerList, StaggerItem } from "@/components/shared/stagger-list";
import { Card } from "@/components/ui/card";
import { PatternCard } from "@/features/insights/components/pattern-card";
import { ThemeBadge } from "@/features/insights/components/theme-badge";
import { formatDate } from "@/lib/utils";

export default async function InsightsPage() {
  const session = await getSession();
  const userId = session?.userId;
  if (!userId) throw new Error("Not authenticated");

  const t = await serverT();

  const [insights] = await query(
    `SELECT ai.*, r.entry_date as reflection_entry_date
     FROM ai_insights ai
     JOIN reflections r ON r.id = ai.reflection_id
     WHERE ai.user_id = ?
     ORDER BY ai.created_at DESC
     LIMIT 20`,
    [userId]
  );

  const allPatterns = (insights || []).flatMap((i: any) =>
    (i.patterns || []).map((p: Record<string, unknown>) => ({
      ...p,
      reflectionDate: i.reflection_entry_date,
    }))
  );

  const allThemes = (insights || []).flatMap((i: any) => i.themes || []);

  return (
    <FadeIn className="max-w-2xl mx-auto space-y-8 pb-20">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-calm-text mb-2">
          {t("insights.pageTitle")}
        </h1>
        <p className="text-sm text-calm-muted">
          {t("insights.pageDesc")}
        </p>
      </div>

      {allPatterns.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-sm font-medium text-calm-muted">
            {t("insights.patternCount", { count: allPatterns.length })}
          </h2>
          <StaggerList className="space-y-2">
            {allPatterns.map((pattern, i) => (
              <StaggerItem key={i}>
                <div className="space-y-1">
                  {pattern.reflectionDate && (
                    <p className="text-xs text-calm-muted">
                      {formatDate(pattern.reflectionDate as string)}
                    </p>
                  )}
                  <PatternCard
                    pattern={{
                      label: pattern.label as string,
                      description: pattern.description as string,
                      confidence: pattern.confidence as "low" | "medium" | "high",
                    }}
                  />
                </div>
              </StaggerItem>
            ))}
          </StaggerList>
        </div>
      )}

      {allThemes.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-sm font-medium text-calm-muted">
            {t("insights.themeCount", { count: allThemes.length })}
          </h2>
          <div className="flex flex-wrap gap-2">
            {allThemes.map((theme, i) => (
              <ThemeBadge
                key={i}
                theme={{
                  name: (theme as Record<string, string>).name,
                  recurrence_hint: (theme as Record<string, string>).recurrence_hint,
                }}
              />
            ))}
          </div>
        </div>
      )}

      {insights?.length === 0 && (
        <Card className="p-10 text-center text-sm text-calm-muted">
          {t("insights.empty")}
        </Card>
      )}
    </FadeIn>
  );
}
