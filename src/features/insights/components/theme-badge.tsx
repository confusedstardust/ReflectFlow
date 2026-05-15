import type { Theme } from "@/types/supabase";

export function ThemeBadge({ theme }: { theme: Theme }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-calm-accent/10 text-calm-accent border border-calm-accent/20">
      {theme.name}
      {theme.recurrence_hint && (
        <span className="opacity-60">· {theme.recurrence_hint}</span>
      )}
    </span>
  );
}
