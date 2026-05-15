import Link from "next/link";
import { formatDateShort } from "@/lib/utils";
import type { ReflectionRow } from "@/types/supabase";

export function ReflectionCard({ reflection }: { reflection: ReflectionRow }) {
  const preview =
    reflection.content.length > 140
      ? reflection.content.slice(0, 140) + "..."
      : reflection.content;

  return (
    <Link
      href={`/workspace?reflection=${reflection.id}`}
      className="block rounded-lg border border-calm-border bg-calm-surface p-4 hover:border-calm-accent/30 hover:bg-calm-accent/[0.03] transition-all"
    >
      <p className="text-xs text-calm-muted mb-1.5">
        {formatDateShort(reflection.entry_date)}
      </p>
      <p className="text-sm text-calm-text leading-relaxed line-clamp-3">
        {preview}
      </p>
    </Link>
  );
}
