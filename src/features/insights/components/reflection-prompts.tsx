import type { ReflectionPrompt } from "@/types/supabase";

export function ReflectionPrompts({ prompts }: { prompts: ReflectionPrompt[] }) {
  return (
    <div className="space-y-2">
      {prompts.map((prompt, i) => (
        <div
          key={i}
          className="flex items-start gap-2.5 text-sm text-calm-text leading-relaxed p-3 rounded-lg bg-calm-bg/50 border border-calm-border"
        >
          <span className="text-calm-accent mt-0.5 shrink-0">&#x2192;</span>
          <span>{prompt.question}</span>
        </div>
      ))}
    </div>
  );
}
