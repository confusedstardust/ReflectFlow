import { query } from "@/lib/db/mysql";
import { getSession } from "@/lib/auth/session";
import { serverT } from "@/lib/i18n/server-t";
import { FadeIn } from "@/components/shared/fade-in";
import { FlowCanvas } from "@/features/flow-graph/components/flow-canvas";
import { FlowLegend } from "@/features/flow-graph/components/flow-legend";

export default async function FlowPage() {
  const session = await getSession();
  const userId = session?.userId;
  if (!userId) throw new Error("Not authenticated");

  const t = await serverT();

  const [states] = await query(
    "SELECT * FROM emotional_states WHERE user_id = ? ORDER BY entry_date ASC LIMIT 50",
    [userId]
  );

  const [themes] = await query(
    "SELECT * FROM tracked_themes WHERE user_id = ? ORDER BY occurrence_count DESC",
    [userId]
  );

  return (
    <FadeIn className="max-w-4xl mx-auto space-y-6 pb-20">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-calm-text mb-2">
          {t("flow.pageTitle")}
        </h1>
        <p className="text-sm text-calm-muted">
          {t("flow.pageDesc")}
        </p>
      </div>

      <FlowLegend />
      <FlowCanvas states={states || []} themes={themes || []} />
    </FadeIn>
  );
}
