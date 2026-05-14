import { createGroq } from "@ai-sdk/groq";

export const groq = process.env.GROQ_API_KEY
  ? createGroq({ apiKey: process.env.GROQ_API_KEY })
  : null;

export function groqModel(modelId = "llama-3.3-70b-versatile") {
  if (!groq) return null;
  return groq(modelId);
}
