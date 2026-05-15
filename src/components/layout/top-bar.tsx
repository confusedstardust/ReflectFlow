"use client";

import { Menu } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useT } from "@/lib/i18n/LanguageProvider";
import { LangToggle } from "@/components/shared/lang-toggle";

export function TopBar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { t } = useT();

  const items = [
    { href: "/workspace", label: t("nav.workspace") },
    { href: "/timeline", label: t("nav.timeline") },
    { href: "/insights", label: t("nav.insights") },
    { href: "/flow", label: t("nav.flow") },
  ];

  return (
    <>
      <header className="md:hidden flex items-center justify-between px-4 py-3 border-b border-calm-border bg-calm-surface">
        <span className="text-sm font-semibold text-calm-text tracking-tight">
          ReflectFlow
        </span>
        <div className="flex items-center gap-1">
          <LangToggle />
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 text-calm-muted hover:text-calm-text transition-colors"
            aria-label={t("nav.toggleMenu")}
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {mobileOpen && (
        <nav className="md:hidden border-b border-calm-border bg-calm-surface px-4 py-3 space-y-1">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "block px-3 py-2 rounded-lg text-sm transition-all",
                "text-calm-muted hover:text-calm-text hover:bg-calm-border/30"
              )}
            >
              {item.label}
            </Link>
          ))}
          <LangToggle
            onToggle={() => setMobileOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm w-full text-left"
          />
        </nav>
      )}
    </>
  );
}
