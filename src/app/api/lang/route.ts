import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { lang } = await request.json();
  const cookieStore = await cookies();
  cookieStore.set("reflectflow_lang", lang, {
    httpOnly: false, // allow client-side read for initial value
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 365,
    path: "/",
  });
  return NextResponse.json({ success: true });
}
