"use client";

import { Card } from "@/components/ui/card";
import { useT } from "@/lib/i18n/LanguageProvider";

export function FlowLegend() {
  const { t } = useT();

  const items = [
    { color: "#8BA78A", label: t("flow.legendPositive") },
    { color: "#C4A0A0", label: t("flow.legendNegative") },
    { color: "#D4C59E", label: t("flow.legendMixed") },
    { color: "#A8B5C0", label: t("flow.legendNeutral") },
  ];

  return (
    <Card className="p-4">
      <h3 className="text-xs font-medium text-calm-muted mb-3 uppercase tracking-wide">
        {t("flow.legendTitle")}
      </h3>
      <div className="flex gap-4">
        {items.map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-xs text-calm-text">{item.label}</span>
          </div>
        ))}
      </div>
      <p className="text-xs text-calm-muted mt-2">
        {t("flow.legendDesc")}
      </p>
    </Card>
  );
}
