"use client";

import { motion } from "motion/react";
import { Card } from "@/components/ui/card";
import { StaggerList, StaggerItem } from "@/components/shared/stagger-list";
import { PatternCard } from "./pattern-card";
import { ThemeBadge } from "./theme-badge";
import { EmotionalVocabulary } from "./emotional-vocabulary";
import { ReflectionPrompts } from "./reflection-prompts";
import { useT } from "@/lib/i18n/LanguageProvider";
import type { AIInsightRow } from "@/types/supabase";

export function InsightPanel({ insight }: { insight: AIInsightRow }) {
  const { t } = useT();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <Card>
        <div className="space-y-6">
          <div>
            <h3 className="text-sm font-medium text-calm-accent mb-1">
              {t("insights.panelTitle")}
            </h3>
            {insight.summary && (
              <p className="text-sm text-calm-muted leading-relaxed italic">
                {insight.summary}
              </p>
            )}
          </div>

          {insight.patterns?.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-xs font-medium text-calm-muted uppercase tracking-wide">
                {t("insights.patterns")}
              </h4>
              <StaggerList className="space-y-2">
                {insight.patterns.map((pattern, i) => (
                  <StaggerItem key={i}>
                    <PatternCard pattern={pattern} />
                  </StaggerItem>
                ))}
              </StaggerList>
            </div>
          )}

          {insight.themes?.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-xs font-medium text-calm-muted uppercase tracking-wide">
                {t("insights.themes")}
              </h4>
              <div className="flex flex-wrap gap-2">
                {insight.themes.map((theme, i) => (
                  <ThemeBadge key={i} theme={theme} />
                ))}
              </div>
            </div>
          )}

          {insight.emotional_vocab?.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-xs font-medium text-calm-muted uppercase tracking-wide">
                {t("insights.vocabulary")}
              </h4>
              <EmotionalVocabulary words={insight.emotional_vocab} />
            </div>
          )}

          {insight.prompts?.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-xs font-medium text-calm-muted uppercase tracking-wide">
                {t("insights.prompts")}
              </h4>
              <ReflectionPrompts prompts={insight.prompts} />
            </div>
          )}
        </div>
      </Card>
    </motion.div>
  );
}
