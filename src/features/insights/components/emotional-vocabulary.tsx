import { Badge } from "@/components/ui/badge";
import type { EmotionalWord } from "@/types/supabase";

export function EmotionalVocabulary({ words }: { words: EmotionalWord[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {words.map((w, i) => (
        <span
          key={i}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs bg-calm-border/20 text-calm-text"
          title={`"${w.context_snippet}"`}
        >
          {w.word}
          <Badge variant={w.category}>{w.category}</Badge>
        </span>
      ))}
    </div>
  );
}
