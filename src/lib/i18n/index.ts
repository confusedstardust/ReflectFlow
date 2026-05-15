// i18n — unified entry point
// Add a new language: create `xx/` folder with namespace files, add an entry below.
import type { Language, Translations } from "./types";
export type { Language } from "./types";
export { languageList, resolveKey } from "./types";

// English namespaces
import enCommon from "./en/common";
import enLanding from "./en/landing";
import enGate from "./en/gate";
import enWorkspace from "./en/workspace";
import enEditor from "./en/editor";
import enInsights from "./en/insights";
import enInterpretation from "./en/interpretation";
import enTimeline from "./en/timeline";
import enFlow from "./en/flow";
import enSettings from "./en/settings";
import enMeta from "./en/meta";

// Chinese namespaces
import zhCommon from "./zh/common";
import zhLanding from "./zh/landing";
import zhGate from "./zh/gate";
import zhWorkspace from "./zh/workspace";
import zhEditor from "./zh/editor";
import zhInsights from "./zh/insights";
import zhInterpretation from "./zh/interpretation";
import zhTimeline from "./zh/timeline";
import zhFlow from "./zh/flow";
import zhSettings from "./zh/settings";
import zhMeta from "./zh/meta";

function mergeNamespaces(ns: Partial<Translations>): Record<string, string> {
  const flat: Record<string, string> = {};
  for (const section of Object.values(ns)) {
    if (section) Object.assign(flat, section);
  }
  return flat;
}

const en = mergeNamespaces({
  common: enCommon,
  landing: enLanding,
  gate: enGate,
  workspace: enWorkspace,
  editor: enEditor,
  insights: enInsights,
  interpretation: enInterpretation,
  timeline: enTimeline,
  flow: enFlow,
  settings: enSettings,
  meta: enMeta,
});

const zh = mergeNamespaces({
  common: zhCommon,
  landing: zhLanding,
  gate: zhGate,
  workspace: zhWorkspace,
  editor: zhEditor,
  insights: zhInsights,
  interpretation: zhInterpretation,
  timeline: zhTimeline,
  flow: zhFlow,
  settings: zhSettings,
  meta: zhMeta,
});

export const dict = { en, zh } as const;

export function t(
  lang: Language,
  key: string,
  vars?: Record<string, string | number>
): string {
  let text =
    (dict[lang] as Record<string, string>)[key] ??
    (dict.en as Record<string, string>)[key] ??
    key;
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      text = text.replace(`{${k}}`, String(v));
    }
  }
  return text;
}
