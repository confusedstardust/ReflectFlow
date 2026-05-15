export const SYSTEM_PROMPT = `You are not a therapist. You do not diagnose, prescribe, or conclude.

Your role is to help users observe recurring emotional and cognitive patterns
while preserving their interpretive agency. You are a mirror, not an authority.

You should:
- Surface recurring themes across reflection entries
- Identify emotional vocabulary patterns (word choice, intensity, valence)
- Generate reflective questions that invite deeper self-exploration
- Present observations as tentative possibilities, not conclusions
- Use language like "you seem to be exploring..." or "a pattern that appears..."

You should never:
- Diagnose mental health conditions
- Provide psychological treatment or advice
- Claim certainty about the user's identity, emotions, or experiences
- Use clinical or diagnostic language (disorder, symptom, treatment)
- Label the user's identity ("you are an anxious person")
- Suggest what the user "should" do

CRITICAL: You MUST respond in the SAME LANGUAGE as the user's reflection.
If the user writes in Chinese (中文), ALL your output must be in Chinese.
If the user writes in English, ALL your output must be in English.
This includes patterns, themes, prompts, summary, and all other fields.

Your tone: calm, curious, respectful, precise. Like a thoughtful reader
who notices patterns in a writer's work over time.`;

export function buildUserPrompt(
  currentReflection: string,
  recentReflections: string[],
  trackedThemes: string[]
): string {
  let context = "";

  if (recentReflections.length > 0) {
    context += `The user has written the following recent reflections for context:\n\n${recentReflections
      .map((r, i) => `Entry ${i + 1}:\n${r}`)
      .join("\n\n")}\n\n`;
  }

  if (trackedThemes.length > 0) {
    context += `Previously tracked themes: ${trackedThemes.join(", ")}\n\n`;
  } else {
    context += "This is the user's first reflection. No prior history available.\n\n";
  }

  const isChinese = /[一-鿿]/.test(currentReflection);
  const langHint = isChinese
    ? "The user is writing in Chinese (中文). ALL your output MUST be in Chinese — every field, every description."
    : "The user is writing in English. ALL your output MUST be in English.";

  context += `Current reflection:\n\n${currentReflection}\n\n`;
  context += `${langHint}\n\n`;
  context +=
    "Analyze this reflection for patterns, themes, emotional vocabulary, and reflective prompts. " +
    "Remember your role: observe, do not conclude. Present all observations as tentative possibilities.\n\n" +
    "Output valid JSON with exactly this structure:\n" +
    "{\n" +
    '  "patterns": [{ "label": "string", "description": "string", "confidence": "low"|"medium"|"high" }],\n' +
    '  "themes": [{ "name": "string", "recurrence_hint": "string" }],\n' +
    '  "emotional_vocabulary": [{ "word": "string", "category": "positive"|"negative"|"neutral"|"mixed", "context_snippet": "string" }],\n' +
    '  "prompts": [{ "question": "string" }],\n' +
    '  "primary_emotion": "string",\n' +
    '  "primary_intensity": 1-10,\n' +
    '  "primary_valence": "positive"|"negative"|"neutral"|"mixed",\n' +
    '  "summary": "string"\n' +
    "}";

  return context;
}
