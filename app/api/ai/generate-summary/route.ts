import { NextResponse } from "next/server";
import { generateText } from "ai";
import { z } from "zod";
import { checkRateLimit } from "@/lib/ai/rate-limit";
import { groqModel } from "@/lib/ai/groq";
import { generateSummaryLocally } from "@/lib/ai/local-suggestions";
import { summaryPrompt } from "@/lib/ai/prompts";
import { resumeSchema } from "@/lib/validation/resume-schema";

const schema = z.object({ data: resumeSchema, targetRole: z.string().optional() });

export async function POST(request: Request) {
  if (!checkRateLimit("ai-summary")) {
    return NextResponse.json({ error: "Too many requests. Try again shortly." }, { status: 429 });
  }

  const input = schema.safeParse(await request.json());
  if (!input.success) {
    return NextResponse.json({ error: "Invalid resume input." }, { status: 400 });
  }

  const { data, targetRole } = input.data;
  const model = groqModel();

  if (model) {
    try {
      const { text } = await generateText({
        model,
        system:
          "You are an expert resume writer. Write a compelling 3-4 sentence professional summary. Be specific, ATS-friendly, and highlight measurable impact. Return ONLY the summary text.",
        prompt: summaryPrompt(data as Parameters<typeof summaryPrompt>[0], targetRole),
        
      });
      return NextResponse.json({ summary: text.trim() });
    } catch {
      // fall through to local fallback
    }
  }

  return NextResponse.json({ summary: generateSummaryLocally(data as Parameters<typeof generateSummaryLocally>[0], targetRole) });
}
