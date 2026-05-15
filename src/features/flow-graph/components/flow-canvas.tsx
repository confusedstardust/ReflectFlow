"use client";

import { useMemo } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  type Node,
  type Edge,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { EmotionNode } from "./emotion-node";
import { useT } from "@/lib/i18n/LanguageProvider";
import type { EmotionalStateRow, TrackedThemeRow } from "@/types/supabase";

const nodeTypes = { emotionNode: EmotionNode };

interface Props {
  states: EmotionalStateRow[];
  themes: TrackedThemeRow[];
}

export function FlowCanvas({ states, themes }: Props) {
  const { t } = useT();

  const { nodes, edges } = useMemo(() => {
    if (states.length === 0) return { nodes: [], edges: [] };

    const cols = Math.min(states.length, 6);
    const nodeList: Node[] = states.map((s, i) => {
      const col = i % cols;
      const row = Math.floor(i / cols);
      return {
        id: s.id,
        type: "emotionNode",
        position: {
          x: col * 200 + 60,
          y: row * 120 + 40,
        },
        data: {
          label: s.primary_emotion,
          valence: s.valence,
          intensity: s.intensity,
        },
      };
    });

    const edgeList: Edge[] = [];
    for (let i = 0; i < nodeList.length - 1; i++) {
      const fromState = states[i];
      const toState = states[i + 1];

      const relevantTheme = themes.find(
        (th) =>
          th.related_themes &&
          (th.related_themes as { name: string }[]).some(
            (rt) =>
              rt.name === fromState.primary_emotion ||
              rt.name === toState.primary_emotion
          )
      );

      edgeList.push({
        id: `e-${fromState.id}-${toState.id}`,
        source: fromState.id,
        target: toState.id,
        label: relevantTheme?.name || "",
        animated: true,
        style: { stroke: "#B7AB98", strokeWidth: 1.5 },
        labelStyle: { fontSize: 10, fill: "#78716C" },
        type: "smoothstep",
      });
    }

    return { nodes: nodeList, edges: edgeList };
  }, [states, themes]);

  if (nodes.length === 0) {
    return (
      <div className="text-center py-20 text-sm text-calm-muted bg-calm-surface rounded-xl border border-calm-border">
        {t("flow.empty")}
      </div>
    );
  }

  return (
    <div className="h-[500px] rounded-xl border border-calm-border overflow-hidden bg-calm-surface">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.3 }}
        attributionPosition="bottom-left"
        proOptions={{ hideAttribution: true }}
      >
        <Background color="#E7E5E4" gap={20} />
        <Controls className="!border-calm-border !rounded-lg !shadow-none" />
        <MiniMap
          nodeColor="#7C9082"
          maskColor="rgba(250, 250, 249, 0.7)"
          className="!border-calm-border !rounded-lg"
        />
      </ReactFlow>
    </div>
  );
}
