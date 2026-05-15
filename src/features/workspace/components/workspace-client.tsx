"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FadeIn } from "@/components/shared/fade-in";
import { StaggerList, StaggerItem } from "@/components/shared/stagger-list";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ReflectionEditor } from "./reflection-editor";
import { ReflectionCard } from "./reflection-card";
import { InsightPanel } from "@/features/insights/components/insight-panel";
import { InterpretationEditor } from "@/features/interpretation/components/interpretation-editor";
import { CoReflectionView } from "@/features/interpretation/components/co-reflection-view";
import { useT } from "@/lib/i18n/LanguageProvider";
import { apiPath } from "@/lib/utils";
import type { ReflectionRow, AIInsightRow, InterpretationRow } from "@/types/supabase";

interface Props {
  todayReflection: (ReflectionRow & { ai_insights: AIInsightRow[] | null; interpretations: InterpretationRow[] | null }) | null;
  recentReflections: ReflectionRow[];
}

export function WorkspaceClient({ todayReflection, recentReflections }: Props) {
  const router = useRouter();
  const { t } = useT();
  const [reflection, setReflection] = useState(todayReflection);
  const [insight, setInsight] = useState<AIInsightRow | null>(
    todayReflection?.ai_insights?.[0] || null
  );
  const [interpretation, setInterpretation] = useState<InterpretationRow | null>(
    todayReflection?.interpretations?.[0] || null
  );
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationMessage, setGenerationMessage] = useState("");

  const messages = [
    t("workspace.thinking.1"),
    t("workspace.thinking.2"),
    t("workspace.thinking.3"),
    t("workspace.thinking.4"),
  ];

  async function handleGenerateInsight() {
    if (!reflection) return;
    setIsGenerating(true);

    let i = 0;
    setGenerationMessage(messages[0]);
    const interval = setInterval(() => {
      i = (i + 1) % messages.length;
      setGenerationMessage(messages[i]);
    }, 2000);

    try {
      const res = await fetch(apiPath("/api/insights"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reflectionId: reflection.id }),
      });

      if (res.ok) {
        const newInsight = await res.json();
        setInsight(newInsight);
      }
    } catch {
      // Silent fail
    } finally {
      clearInterval(interval);
      setIsGenerating(false);
      setGenerationMessage("");
    }
  }

  async function handleCreateReflection() {
    const res = await fetch(apiPath("/api/reflections"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: "" }),
    });

    if (res.ok) {
      const newReflection = await res.json();
      setReflection(newReflection);
      setInsight(null);
      setInterpretation(null);
      router.refresh();
    }
  }

  // No reflection yet
  if (!reflection) {
    return (
      <FadeIn className="max-w-2xl mx-auto space-y-8">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-calm-text mb-2">
            {t("workspace.title")}
          </h1>
          <p className="text-sm text-calm-muted">
            {t("workspace.desc.empty")}
          </p>
        </div>

        <Card className="flex flex-col items-center py-16 text-center">
          <p className="text-sm text-calm-muted mb-4">
            {t("workspace.empty.title")}
          </p>
          <Button onClick={handleCreateReflection}>
            {t("workspace.empty.button")}
          </Button>
        </Card>

        {recentReflections.length > 0 && (
          <div className="space-y-3">
            <h2 className="text-sm font-medium text-calm-muted">
              {t("workspace.recent")}
            </h2>
            <StaggerList className="space-y-2">
              {recentReflections.map((r) => (
                <StaggerItem key={r.id}>
                  <ReflectionCard reflection={r} />
                </StaggerItem>
              ))}
            </StaggerList>
          </div>
        )}
      </FadeIn>
    );
  }

  return (
    <FadeIn className="max-w-2xl mx-auto space-y-8 pb-20">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-calm-text mb-2">
          {t("workspace.title")}
        </h1>
        <p className="text-sm text-calm-muted">
          {t("workspace.desc.active")}
        </p>
      </div>

      <ReflectionEditor
        reflectionId={reflection.id}
        initialContent={reflection.content}
      />

      <div className="flex items-center gap-3">
        <Button
          onClick={handleGenerateInsight}
          disabled={isGenerating || !reflection.content || reflection.content.length < 10}
          variant={insight ? "secondary" : "primary"}
        >
          {insight ? t("workspace.regenerateButton") : t("workspace.reflectButton")}
        </Button>
        {isGenerating && (
          <span className="text-sm text-calm-muted animate-pulse">
            {generationMessage}
          </span>
        )}
      </div>

      {insight && <InsightPanel insight={insight} />}

      {insight && !interpretation && (
        <InterpretationEditor
          reflectionId={reflection.id}
          onSave={(interp) => {
            setInterpretation(interp);
            router.refresh();
          }}
        />
      )}

      {insight && interpretation && (
        <CoReflectionView insight={insight} interpretation={interpretation} />
      )}

      {recentReflections.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-sm font-medium text-calm-muted">
            {t("workspace.recent")}
          </h2>
          <StaggerList className="space-y-2">
            {recentReflections.map((r) => (
              <StaggerItem key={r.id}>
                <ReflectionCard reflection={r} />
              </StaggerItem>
            ))}
          </StaggerList>
        </div>
      )}
    </FadeIn>
  );
}
