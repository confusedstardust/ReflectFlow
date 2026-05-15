"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useT } from "@/lib/i18n/LanguageProvider";

interface WeeklySummaryData {
  weekStart: string;
  dominantTheme: string;
  reflectionCount: number;
}

export function WeeklySummaryList({
  summaries,
}: {
  summaries: WeeklySummaryData[];
}) {
  const { t } = useT();

  if (summaries.length === 0) {
    return (
      <Card className="p-6 text-center text-sm text-calm-muted">
        {t("timeline.weeklyEmpty")}
      </Card>
    );
  }

  return (
    <div className="space-y-2">
      <h3 className="text-sm font-medium text-calm-text">
        {t("timeline.weeklyTitle")}
      </h3>
      {summaries.map((s) => {
        const date = new Date(s.weekStart).toLocaleDateString(
          typeof navigator !== "undefined" && navigator.language || "en-US",
          { month: "short", day: "numeric" }
        );
        const countKey =
          s.reflectionCount === 1
            ? "timeline.countLabel"
            : "timeline.countLabel_plural";

        return (
          <Card
            key={s.weekStart}
            className="p-4 flex items-center justify-between"
          >
            <div>
              <p className="text-sm font-medium text-calm-text">
                {t("timeline.weekLabel", { date })}
              </p>
              <p className="text-xs text-calm-muted mt-0.5">
                {t(countKey, { n: s.reflectionCount })}
              </p>
            </div>
            <Badge variant="mixed">{s.dominantTheme}</Badge>
          </Card>
        );
      })}
    </div>
  );
}
