"use client";

import { Check, Loader2, AlertCircle, Circle } from "lucide-react";
import { useT } from "@/lib/i18n/LanguageProvider";

type Status = "saved" | "saving" | "unsaved" | "error";

export function SaveIndicator({ status }: { status: Status }) {
  const { t } = useT();

  const config: Record<Status, { icon: typeof Check; label: string; className: string }> = {
    saved: { icon: Check, label: t("save.saved"), className: "text-calm-positive" },
    saving: { icon: Loader2, label: t("save.saving"), className: "text-calm-muted animate-spin" },
    unsaved: { icon: Circle, label: t("save.unsaved"), className: "text-calm-mixed" },
    error: { icon: AlertCircle, label: t("save.failed"), className: "text-calm-negative" },
  };

  const s = config[status];
  const Icon = s.icon;
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs ${s.className}`}>
      <Icon className="w-3 h-3" />
      {s.label}
    </span>
  );
}
