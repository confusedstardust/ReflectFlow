import { NextResponse } from "next/server";
import { queryOne } from "@/lib/db/mysql";
import { getUserIdFromRequest } from "@/lib/auth/session";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ reflectionId: string }> }
) {
  const userId = getUserIdFromRequest(request);
  const { reflectionId } = await params;

  const data = await queryOne(
    "SELECT * FROM ai_insights WHERE reflection_id = ? AND user_id = ?",
    [reflectionId, userId]
  );

  if (!data) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json(data);
}
