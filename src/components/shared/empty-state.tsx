export function EmptyState({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <p className="text-sm font-medium text-calm-text mb-1">{title}</p>
      <p className="text-sm text-calm-muted max-w-xs">{description}</p>
    </div>
  );
}
