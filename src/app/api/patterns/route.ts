import { NextResponse } from "next/server";
import { query } from "@/lib/db/mysql";
import { getUserIdFromRequest } from "@/lib/auth/session";

export async function GET(request: Request) {
  const userId = getUserIdFromRequest(request);

  const [states] = await query(
    "SELECT * FROM emotional_states WHERE user_id = ? ORDER BY entry_date ASC LIMIT 50",
    [userId]
  );

  const [themes] = await query(
    "SELECT * FROM tracked_themes WHERE user_id = ? ORDER BY occurrence_count DESC",
    [userId]
  );

  return NextResponse.json({
    states: states || [],
    themes: themes || [],
  });
}
