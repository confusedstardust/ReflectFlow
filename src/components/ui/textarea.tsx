import { cn } from "@/lib/utils";

export function Textarea({
  className,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        "w-full rounded-lg border border-calm-border bg-calm-surface px-4 py-3 text-sm text-calm-text placeholder:text-calm-muted/50",
        "focus:outline-none focus:ring-2 focus:ring-calm-accent/20 focus:border-calm-accent/40",
        "transition-all resize-none",
        className
      )}
      {...props}
    />
  );
}
