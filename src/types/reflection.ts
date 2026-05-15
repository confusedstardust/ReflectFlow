import type {
  ReflectionRow,
  AIInsightRow,
  InterpretationRow,
} from "./supabase";

export interface ReflectionWithRelations extends ReflectionRow {
  ai_insight?: AIInsightRow | null;
  interpretation?: InterpretationRow | null;
}

export interface TimelineData {
  emotionTrend: {
    date: string;
    primary_emotion: string;
    intensity: number;
    valence: string;
  }[];
  themeFrequencies: {
    name: string;
    count: number;
    category: string | null;
    first_seen: string;
    last_seen: string;
  }[];
  weeklySummaries: {
    weekStart: string;
    dominantTheme: string;
    reflectionCount: number;
  }[];
}

export interface PatternTransition {
  from: string;
  to: string;
  strength: number;
  theme: string;
}
