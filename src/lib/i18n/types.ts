export type Language = "en" | "zh";

export interface LanguageMeta {
  code: Language;
  label: string;       // shown in the toggle
  nativeLabel: string; // native name
}

export const languageList: LanguageMeta[] = [
  { code: "en", label: "English", nativeLabel: "English" },
  { code: "zh", label: "Chinese", nativeLabel: "中文" },
];

// Each language module must export an object matching this shape.
// TypeScript ensures every namespace has the same keys across languages.
export interface Translations {
  common: Record<string, string>;
  landing: Record<string, string>;
  gate: Record<string, string>;
  workspace: Record<string, string>;
  editor: Record<string, string>;
  insights: Record<string, string>;
  interpretation: Record<string, string>;
  timeline: Record<string, string>;
  flow: Record<string, string>;
  settings: Record<string, string>;
  meta: Record<string, string>;
}

// Path mapping: namespace -> translation key prefix
// e.g. key "nav.workspace" → namespace "common", rawKey "nav.workspace"
export function resolveKey(key: string): { ns: keyof Translations; raw: string } {
  const ns = key.split(".")[0] as keyof Translations;
  if (ns && ns in NAMESPACES) return { ns, raw: key };
  return { ns: "common", raw: key };
}

const NAMESPACES: Record<string, true> = {
  common: true, landing: true, gate: true, workspace: true,
  editor: true, insights: true, interpretation: true,
  timeline: true, flow: true, settings: true, meta: true,
};
