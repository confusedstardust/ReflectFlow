"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { Card } from "@/components/ui/card";
import { useT } from "@/lib/i18n/LanguageProvider";

interface EmotionDataPoint {
  entry_date: string;
  primary_emotion: string;
  intensity: number;
  valence: string;
}

export function EmotionTrendChart({ data }: { data: EmotionDataPoint[] }) {
  const { t } = useT();

  if (data.length === 0) {
    return (
      <Card className="p-6 text-center text-sm text-calm-muted">
        {t("timeline.empty")}
      </Card>
    );
  }

  const chartData = data.map((d) => ({
    date: d.entry_date,
    intensity: d.intensity,
    emotion: d.primary_emotion,
    valence: d.valence,
  }));

  return (
    <Card className="p-4">
      <h3 className="text-sm font-medium text-calm-text mb-4">
        {t("timeline.chartTitle")}
      </h3>
      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={chartData}>
          <XAxis
            dataKey="date"
            tick={{ fontSize: 11, fill: "#78716C" }}
            tickLine={false}
            axisLine={{ stroke: "#E7E5E4" }}
          />
          <YAxis
            domain={[1, 10]}
            ticks={[1, 3, 5, 7, 9, 10]}
            tick={{ fontSize: 11, fill: "#78716C" }}
            tickLine={false}
            axisLine={false}
          />
          <ReferenceLine y={5} stroke="#E7E5E4" strokeDasharray="3 3" />
          <Tooltip
            contentStyle={{
              backgroundColor: "#FFFFFF",
              border: "1px solid #E7E5E4",
              borderRadius: "8px",
              fontSize: "12px",
              color: "#1C1917",
            }}
            labelStyle={{ color: "#78716C" }}
            formatter={(value) => {
              return [`${Number(value)}/10`, t("timeline.intensityTooltip")];
            }}
          />
          <Line
            type="monotone"
            dataKey="intensity"
            stroke="#7C9082"
            strokeWidth={2}
            dot={{ r: 4, fill: "#7C9082", strokeWidth: 0 }}
            activeDot={{ r: 6, fill: "#7C9082", strokeWidth: 0 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
}
