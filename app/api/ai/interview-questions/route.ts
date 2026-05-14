import { NextResponse } from "next/server";
import { z } from "zod";
import { resumeSchema } from "@/lib/validation/resume-schema";
import { generateInterviewQuestionsLocally } from "@/lib/ai/local-suggestions";

const schema = z.object({ data: resumeSchema });

export async function POST(request: Request) {
  const input = schema.safeParse(await request.json());
  if (!input.success) return NextResponse.json({ error: "Invalid resume input." }, { status: 400 });
  return NextResponse.json({ questions: generateInterviewQuestionsLocally(input.data.data) });
}
