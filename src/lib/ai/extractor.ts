import { createDeepSeekClient } from "./client";
import { SYSTEM_PROMPT, buildUserPrompt } from "./prompts";
import { AIInsightOutputSchema, type AIInsightOutput } from "./schemas";

export async function extractInsights(
  currentReflection: string,
  recentReflections: string[],
  trackedThemes: string[]
): Promise<AIInsightOutput> {
  const deepseek = createDeepSeekClient();

  const userMessage = buildUserPrompt(
    currentReflection,
    recentReflections,
    trackedThemes
  );

  const response = await deepseek.chat.completions.create({
    model: "deepseek-chat",
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: userMessage },
    ],
    response_format: { type: "json_object" },
    temperature: 0.7,
    max_tokens: 2000,
  });

  const raw = response.choices[0]?.message?.content;
  if (!raw) throw new Error("Empty AI response");

  const parsed = JSON.parse(raw);
  return AIInsightOutputSchema.parse(parsed);
}
