import { cn } from "@/lib/utils";

export function Card({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-xl border border-calm-border bg-calm-surface p-6",
        className
      )}
      {...props}
    />
  );
}
