"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useT } from "@/lib/i18n/LanguageProvider";
import { apiPath } from "@/lib/utils";
import type { InterpretationRow } from "@/types/supabase";

interface Props {
  reflectionId: string;
  onSave: (interp: InterpretationRow) => void;
}

export function InterpretationEditor({ reflectionId, onSave }: Props) {
  const [content, setContent] = useState("");
  const [saving, setSaving] = useState(false);
  const { t } = useT();

  async function handleSave() {
    if (!content.trim()) return;
    setSaving(true);

    const res = await fetch(apiPath(`/api/reflections/${reflectionId}`), {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ interpretation: content }),
    });

    if (res.ok) {
      const data = await res.json();
      onSave(data.interpretations?.[0] || { id: "", reflection_id: reflectionId, content, created_at: "", updated_at: "" });
    }
    setSaving(false);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <Card className="border-calm-human/30">
        <div className="space-y-3">
          <div>
            <h3 className="text-sm font-medium text-calm-human mb-1">
              {t("interpretation.title")}
            </h3>
            <p className="text-xs text-calm-muted">
              {t("interpretation.desc")}
            </p>
          </div>
          <Textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder={t("interpretation.placeholder")}
            className="min-h-[120px] border-calm-human/20 focus:ring-calm-human/20 focus:border-calm-human/30"
          />
          <div className="flex items-center gap-3">
            <Button
              onClick={handleSave}
              disabled={saving || !content.trim()}
              variant="secondary"
              size="sm"
            >
              {saving ? t("interpretation.saving") : t("interpretation.save")}
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
