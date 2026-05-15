"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PenLine, TrendingUp, Lightbulb, GitGraph, LogOut, Settings } from "lucide-react";
import { cn, apiPath } from "@/lib/utils";
import { useT } from "@/lib/i18n/LanguageProvider";
import { LangToggle } from "@/components/shared/lang-toggle";

export function Sidebar() {
  const pathname = usePathname();
  const { t, lang, setLang } = useT();

  const items = [
    { href: "/workspace", label: t("nav.workspace"), icon: PenLine },
    { href: "/timeline", label: t("nav.timeline"), icon: TrendingUp },
    { href: "/insights", label: t("nav.insights"), icon: Lightbulb },
    { href: "/flow", label: t("nav.flow"), icon: GitGraph },
    { href: "/settings", label: t("nav.settings"), icon: Settings },
  ];

  return (
    <aside className="hidden md:flex w-56 flex-col border-r border-calm-border bg-calm-surface shrink-0">
      <Link
        href="/workspace"
        className="px-5 py-5 text-lg font-semibold tracking-tight text-calm-text hover:text-calm-accent transition-colors"
      >
        SoulSync
      </Link>

      <nav className="flex-1 px-3 space-y-0.5">
        {items.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all",
                active
                  ? "bg-calm-accent/10 text-calm-accent font-medium"
                  : "text-calm-muted hover:text-calm-text hover:bg-calm-border/30"
              )}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Language toggle */}
      <div className="px-3 py-2 border-t border-calm-border">
        <LangToggle className="w-full px-3 py-2 rounded-lg hover:bg-calm-border/20 text-xs" />
      </div>

      <div className="px-5 py-3 border-t border-calm-border">
        <form action={apiPath("/api/auth/signout")} method="POST">
          <button
            type="submit"
            className="flex items-center gap-2 text-sm text-calm-muted hover:text-calm-text transition-colors w-full"
          >
            <LogOut className="w-4 h-4" />
            {t("nav.leave")}
          </button>
        </form>
      </div>
    </aside>
  );
}
