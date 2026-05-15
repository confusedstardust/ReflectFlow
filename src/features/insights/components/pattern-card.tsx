import { Badge } from "@/components/ui/badge";
import type { Pattern } from "@/types/supabase";

const confidenceVariant: Record<string, "positive" | "mixed" | "negative"> = {
  high: "positive",
  medium: "mixed",
  low: "negative",
};

// This component uses the t function from useT via a prop-based approach
// since it's a presentational component that receives translated content from parent
export function PatternCard({ pattern }: { pattern: Pattern }) {
  const confidenceLabel = `${pattern.confidence} confidence`;

  return (
    <div className="rounded-lg border border-calm-border bg-calm-bg/50 p-3">
      <div className="flex items-start justify-between gap-2 mb-1">
        <span className="text-sm font-medium text-calm-text">
          {pattern.label}
        </span>
        <Badge variant={confidenceVariant[pattern.confidence]}>
          {confidenceLabel}
        </Badge>
      </div>
      <p className="text-xs text-calm-muted leading-relaxed">
        {pattern.description}
      </p>
    </div>
  );
}
