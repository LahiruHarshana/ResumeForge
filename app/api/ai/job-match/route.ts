import { NextResponse } from "next/server";
import { generateObject } from "ai";
import { z } from "zod";
import { checkRateLimit } from "@/lib/ai/rate-limit";
import { groqModel } from "@/lib/ai/groq";
import { generateJobMatchLocally } from "@/lib/ai/local-suggestions";
import { resumeSchema } from "@/lib/validation/resume-schema";

const inputSchema = z.object({ data: resumeSchema, jobDescription: z.string().min(10) });

const matchSchema = z.object({
  matchScore: z.number().min(0).max(100),
  matchedKeywords: z.array(z.string()),
  missingKeywords: z.array(z.string()),
  suggestions: z.array(z.string()),
  improvedSummary: z.string().optional(),
});

export async function POST(request: Request) {
  if (!checkRateLimit("ai-job-match")) {
    return NextResponse.json({ error: "Too many requests. Try again shortly." }, { status: 429 });
  }

  const input = inputSchema.safeParse(await request.json());
  if (!input.success) {
    return NextResponse.json({ error: "Invalid job match input." }, { status: 400 });
  }

  const { data, jobDescription } = input.data;
  const model = groqModel();

  if (model) {
    try {
      const { object } = await generateObject({
        model,
        schema: matchSchema,
        system:
          "You are an ATS expert. Compare the resume to the job description and return a structured analysis with a match score, keywords present, keywords missing, and 3-5 actionable suggestions.",
        prompt: `RESUME:\n${JSON.stringify(data).slice(0, 5000)}\n\nJOB DESCRIPTION:\n${jobDescription.slice(0, 3000)}`,
      });
      return NextResponse.json(object);
    } catch {
      // fall through to local fallback
    }
  }

  return NextResponse.json(generateJobMatchLocally(data as Parameters<typeof generateJobMatchLocally>[0], jobDescription));
}
