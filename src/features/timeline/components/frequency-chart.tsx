"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Card } from "@/components/ui/card";
import { useT } from "@/lib/i18n/LanguageProvider";

interface ThemeFrequency {
  name: string;
  count: number;
}

export function FrequencyChart({ data }: { data: ThemeFrequency[] }) {
  const { t } = useT();

  if (data.length === 0) {
    return (
      <Card className="p-6 text-center text-sm text-calm-muted">
        {t("timeline.frequencyEmpty")}
      </Card>
    );
  }

  return (
    <Card className="p-4">
      <h3 className="text-sm font-medium text-calm-text mb-4">
        {t("timeline.frequencyTitle")}
      </h3>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data} layout="vertical">
          <XAxis type="number" hide />
          <YAxis
            dataKey="name"
            type="category"
            tick={{ fontSize: 12, fill: "#78716C" }}
            tickLine={false}
            axisLine={false}
            width={120}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#FFFFFF",
              border: "1px solid #E7E5E4",
              borderRadius: "8px",
              fontSize: "12px",
              color: "#1C1917",
            }}
            formatter={(value: unknown) => [`${value} occurrences`, t("timeline.frequencyTooltip")]}
          />
          <Bar
            dataKey="count"
            fill="#B7AB98"
            radius={[0, 4, 4, 0]}
            barSize={24}
          />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}
