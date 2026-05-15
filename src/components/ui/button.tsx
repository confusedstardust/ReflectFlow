import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md";
}

export function Button({
  className,
  variant = "primary",
  size = "md",
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-lg font-medium transition-all focus:outline-none focus:ring-2 focus:ring-calm-accent/30 disabled:opacity-50 disabled:pointer-events-none",
        variant === "primary" && "bg-calm-accent text-white hover:bg-calm-accent/90",
        variant === "secondary" && "border border-calm-border text-calm-text hover:bg-calm-border/30",
        variant === "ghost" && "text-calm-muted hover:text-calm-text hover:bg-calm-border/20",
        size === "sm" && "px-3 py-1.5 text-xs",
        size === "md" && "px-4 py-2 text-sm",
        className
      )}
      {...props}
    />
  );
}
