"use client";

import { Globe } from "lucide-react";
import { useT } from "@/lib/i18n/LanguageProvider";

interface LangToggleProps {
  className?: string;
  onToggle?: () => void;
}

export function LangToggle({ className = "", onToggle }: LangToggleProps) {
  const { lang, setLang } = useT();

  const next = lang === "en" ? "zh" : "en";

  function handleClick() {
    setLang(next);
    onToggle?.();
  }

  return (
    <button
      onClick={handleClick}
      className={`inline-flex items-center gap-1.5 text-sm text-calm-muted hover:text-calm-text transition-colors ${className}`}
      title={next === "en" ? "Switch to English" : "切换到中文"}
    >
      <Globe className="w-4 h-4" />
      <span>{lang === "en" ? "中文" : "English"}</span>
    </button>
  );
}
