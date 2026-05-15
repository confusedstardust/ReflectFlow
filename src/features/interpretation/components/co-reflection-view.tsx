"use client";

import { Card } from "@/components/ui/card";
import { FadeIn } from "@/components/shared/fade-in";
import { PatternCard } from "@/features/insights/components/pattern-card";
import { ReflectionPrompts } from "@/features/insights/components/reflection-prompts";
import { useT } from "@/lib/i18n/LanguageProvider";
import type { AIInsightRow, InterpretationRow } from "@/types/supabase";

interface Props {
  insight: AIInsightRow;
  interpretation: InterpretationRow;
}

export function CoReflectionView({ insight, interpretation }: Props) {
  const { t } = useT();

  return (
    <FadeIn>
      <div className="space-y-4">
        <h3 className="text-sm font-medium text-calm-text">
          {t("coreflection.title")}
        </h3>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* AI Observations */}
          <Card className="border-calm-accent/20 bg-calm-accent/[0.02]">
            <div className="space-y-3">
              <p className="text-xs font-medium text-calm-accent uppercase tracking-wide">
                {t("coreflection.aiColumn")}
              </p>
              {insight.patterns?.map((p, i) => (
                <PatternCard key={i} pattern={p} />
              ))}
              {insight.prompts?.length > 0 && (
                <ReflectionPrompts prompts={insight.prompts} />
              )}
            </div>
          </Card>

          {/* Human Interpretation */}
          <Card className="border-calm-human/30 bg-calm-human/[0.02]">
            <div className="space-y-3">
              <p className="text-xs font-medium text-calm-human uppercase tracking-wide">
                {t("coreflection.humanColumn")}
              </p>
              <p className="text-sm text-calm-text leading-relaxed">
                {interpretation.content}
              </p>
            </div>
          </Card>
        </div>
      </div>
    </FadeIn>
  );
}
