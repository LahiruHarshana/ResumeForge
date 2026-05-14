import { NextResponse } from "next/server";
import { generateText } from "ai";
import { z } from "zod";
import { checkRateLimit } from "@/lib/ai/rate-limit";
import { groqModel } from "@/lib/ai/groq";
import { improveBulletLocally } from "@/lib/ai/local-suggestions";
import { improveBulletPrompt } from "@/lib/ai/prompts";

const schema = z.object({
  bullet: z.string().min(1).max(500),
  jobTitle: z.string().optional(),
  industry: z.string().optional(),
});

export async function POST(request: Request) {
  if (!checkRateLimit("ai-improve")) {
    return NextResponse.json({ error: "Too many requests. Try again shortly." }, { status: 429 });
  }

  const input = schema.safeParse(await request.json());
  if (!input.success) {
    return NextResponse.json({ error: "Invalid input." }, { status: 400 });
  }

  const { bullet, jobTitle } = input.data;
  const model = groqModel();

  if (model) {
    try {
      const { text } = await generateText({
        model,
        system:
          "You are an expert resume writer. Improve the bullet point using STAR method. Start with a strong action verb. Include metrics where possible. Be concise (max 2 lines). Return ONLY the improved bullet, no explanation.",
        prompt: improveBulletPrompt(bullet, jobTitle),
        
      });
      return NextResponse.json({ suggestion: text.trim() });
    } catch {
      // fall through to local fallback
    }
  }

  return NextResponse.json({ suggestion: improveBulletLocally(bullet) });
}
