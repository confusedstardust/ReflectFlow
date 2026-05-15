export interface ReflectionRow {
  id: string;
  content: string;
  entry_date: string;
  created_at: string;
  updated_at: string;
}

export interface AIInsightRow {
  id: string;
  reflection_id: string;
  patterns: Pattern[];
  themes: Theme[];
  emotional_vocab: EmotionalWord[];
  prompts: ReflectionPrompt[];
  summary: string | null;
  created_at: string;
}

export interface InterpretationRow {
  id: string;
  reflection_id: string;
  content: string;
  created_at: string;
  updated_at: string;
}

export interface TrackedThemeRow {
  id: string;
  name: string;
  category: string | null;
  first_seen: string;
  last_seen: string;
  occurrence_count: number;
  related_themes: { name: string; relation_strength: number }[];
  created_at: string;
  updated_at: string;
}

export interface EmotionalStateRow {
  id: string;
  reflection_id: string;
  primary_emotion: string;
  intensity: number;
  valence: "positive" | "negative" | "neutral" | "mixed";
  entry_date: string;
  created_at: string;
}

// Sub-types used in AI output
export interface Pattern {
  label: string;
  description: string;
  confidence: "low" | "medium" | "high";
}

export interface Theme {
  name: string;
  recurrence_hint: string;
}

export interface EmotionalWord {
  word: string;
  category: "positive" | "negative" | "neutral" | "mixed";
  context_snippet: string;
}

export interface ReflectionPrompt {
  question: string;
}
