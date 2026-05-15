import { cookies } from "next/headers";
import { t as translate, type Language } from "./index";

export async function serverT() {
  const cookieStore = await cookies();
  const langCookie = cookieStore.get("reflectflow_lang");
  const lang: Language = (langCookie?.value as Language) || "zh";
  return (key: string, vars?: Record<string, string | number>) => translate(lang, key, vars);
}
