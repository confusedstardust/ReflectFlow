export function cn(...classes: (string | undefined | false | null)[]) {
  return classes.filter(Boolean).join(" ");
}

export function formatDate(date: string | Date, locale = "zh-CN"): string {
  return new Date(date).toLocaleDateString(locale, {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

export function formatDateShort(date: string | Date, locale = "zh-CN"): string {
  return new Date(date).toLocaleDateString(locale, {
    month: "short",
    day: "numeric",
  });
}
