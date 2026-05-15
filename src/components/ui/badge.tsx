import { cn } from "@/lib/utils";

export function Badge({
  className,
  variant = "neutral",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & {
  variant?: "positive" | "negative" | "neutral" | "mixed";
}) {
  const colorMap = {
    positive: "bg-calm-positive/10 text-calm-positive",
    negative: "bg-calm-negative/10 text-calm-negative",
    neutral: "bg-calm-neutral/10 text-calm-neutral",
    mixed: "bg-calm-mixed/10 text-calm-mixed",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
        colorMap[variant],
        className
      )}
      {...props}
    />
  );
}
