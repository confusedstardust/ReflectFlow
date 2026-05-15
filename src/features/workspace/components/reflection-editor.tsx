"use client";

import { useState, useRef } from "react";
import { Textarea } from "@/components/ui/textarea";
import { SaveIndicator } from "./save-indicator";
import { useAutoSave } from "../hooks/use-auto-save";
import { useT } from "@/lib/i18n/LanguageProvider";

interface ReflectionEditorProps {
  reflectionId: string | null;
  initialContent: string;
}

export function ReflectionEditor({
  reflectionId,
  initialContent,
}: ReflectionEditorProps) {
  const [content, setContent] = useState(initialContent);
  const { status, save } = useAutoSave(reflectionId, content);
  const { t } = useT();

  const isMac = typeof navigator !== "undefined" && navigator.platform?.includes("Mac");
  const shortcut = isMac ? "⌘S" : "Ctrl+S";

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-calm-muted">
          {t("editor.label")}
        </label>
        <SaveIndicator status={status} />
      </div>
      <Textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        onKeyDown={async (e) => {
          if ((e.metaKey || e.ctrlKey) && e.key === "s") {
            e.preventDefault();
            await save();
          }
        }}
        placeholder={t("editor.placeholder")}
        className="min-h-[280px] text-base leading-relaxed"
      />
      <p className="text-xs text-calm-muted">
        {t("editor.info", {
          count: content.length,
          shortcut,
        })}
      </p>
    </div>
  );
}
