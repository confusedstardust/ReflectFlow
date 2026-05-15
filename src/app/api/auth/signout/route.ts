import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST() {
  const cookieStore = await cookies();
  cookieStore.delete("reflectflow_session");
  return NextResponse.redirect(new URL("/gate", process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"));
}
