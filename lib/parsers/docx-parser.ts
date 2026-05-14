import mammoth from "mammoth";
import { detectResumeSections } from "@/lib/parsers/section-detector";

export async function parseDocxResume(file: File) {
  const arrayBuffer = await file.arrayBuffer();
  const result = await mammoth.extractRawText({ arrayBuffer });
  return detectResumeSections(result.value);
}
