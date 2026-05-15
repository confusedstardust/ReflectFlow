"use client";

import { Handle, Position } from "@xyflow/react";
import type { NodeProps } from "@xyflow/react";

const colorMap: Record<string, string> = {
  positive: "bg-calm-positive/10 border-calm-positive text-calm-positive",
  negative: "bg-calm-negative/10 border-calm-negative text-calm-negative",
  neutral: "bg-calm-neutral/10 border-calm-neutral text-calm-neutral",
  mixed: "bg-calm-mixed/10 border-calm-mixed text-calm-mixed",
};

export function EmotionNode({ data }: NodeProps) {
  const valence = (data.valence as string) || "neutral";
  const intensity = (data.intensity as number) || 5;
  const scale = 0.75 + intensity * 0.05;

  return (
    <div
      className={`px-4 py-2 rounded-lg border-2 font-medium text-xs ${colorMap[valence] || colorMap.neutral}`}
      style={{ transform: `scale(${scale})` }}
    >
      <Handle type="target" position={Position.Left} className="!bg-calm-muted" />
      <span>{data.label as string}</span>
      <Handle type="source" position={Position.Right} className="!bg-calm-muted" />
    </div>
  );
}
