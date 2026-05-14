import { NextResponse } from "next/server";
import { generateText } from "ai";
import { z } from "zod";
import { checkRateLimit } from "@/lib/ai/rate-limit";
import { groqModel } from "@/lib/ai/groq";
import { coverLetterPrompt } from "@/lib/ai/prompts";
import { resumeSchema } from "@/lib/validation/resume-schema";
import type { ResumeData } from "@/types/resume";

const schema = z.object({ data: resumeSchema, jobDescription: z.string().min(10) });

function localCoverLetter(data: ResumeData): string {
  const name = data.personalInfo.fullName || "Candidate";
  const skills = data.skills.flatMap((s) => s.items).slice(0, 5).join(", ");
  return `Dear Hiring Team,\n\nI am excited to apply for this opportunity. My background as ${data.personalInfo.title || "a professional"} includes hands-on work with ${skills || "cross-functional delivery and measurable outcomes"}.\n\nYour role stood out because it values impact, ownership, and practical execution. In my recent work I have focused on building reliable solutions, improving measurable outcomes, and communicating clearly with stakeholders.\n\nThank you for your time and consideration.\n\nSincerely,\n${name}`;
}

export async function POST(request: Request) {
  if (!checkRateLimit("ai-cover-letter")) {
    return NextResponse.json({ error: "Too many requests. Try again shortly." }, { status: 429 });
  }

  const input = schema.safeParse(await request.json());
  if (!input.success) {
    return NextResponse.json({ error: "Invalid input." }, { status: 400 });
  }

  const { data, jobDescription } = input.data;
  const model = groqModel();

  if (model) {
    try {
      const { text } = await generateText({
        model,
        system:
          "You are an expert career coach. Write a concise, professional cover letter (3-4 paragraphs). Tailor it to the job description. Base it only on the provided resume data. Do not invent experience. Return ONLY the letter text.",
        prompt: coverLetterPrompt(data as Parameters<typeof coverLetterPrompt>[0], jobDescription),
        
      });
      return NextResponse.json({ coverLetter: text.trim() });
    } catch {
      // fall through to local fallback
    }
  }

  return NextResponse.json({ coverLetter: localCoverLetter(data as ResumeData) });
}
