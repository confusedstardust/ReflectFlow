import { z } from "zod";

export const PatternSchema = z.object({
  label: z.string().describe("A short name for the observed pattern"),
  description: z
    .string()
    .describe(
      "2-3 sentences describing the pattern. Tentative, observational language."
    ),
  confidence: z
    .enum(["low", "medium", "high"])
    .describe("How strongly this pattern appears across entries"),
});

export const ThemeSchema = z.object({
  name: z.string().describe("Short theme name, e.g. 'Creative exhaustion'"),
  recurrence_hint: z
    .string()
    .describe("When this theme has appeared before, if known"),
});

export const EmotionalVocabSchema = z.object({
  word: z.string().describe("An emotion word the user used"),
  category: z.enum(["positive", "negative", "neutral", "mixed"]),
  context_snippet: z
    .string()
    .describe("Brief phrase showing how the word was used"),
});

export const PromptSchema = z.object({
  question: z
    .string()
    .describe(
      "A reflective question. Open-ended, no implied answer. Should invite exploration, not steer toward a conclusion."
    ),
});

export const AIInsightOutputSchema = z.object({
  patterns: z.array(PatternSchema).min(1).max(5),
  themes: z.array(ThemeSchema).min(1).max(5),
  emotional_vocabulary: z.array(EmotionalVocabSchema).min(1).max(10),
  prompts: z.array(PromptSchema).min(1).max(3),
  primary_emotion: z
    .string()
    .describe("The single most salient emotional signal in this entry"),
  primary_intensity: z.number().int().min(1).max(10),
  primary_valence: z.enum(["positive", "negative", "neutral", "mixed"]),
  summary: z
    .string()
    .describe(
      "1-2 sentence neutral observation of the reflection's emotional landscape"
    ),
});

export type AIInsightOutput = z.infer<typeof AIInsightOutputSchema>;
