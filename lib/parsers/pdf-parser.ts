import { detectResumeSections } from "@/lib/parsers/section-detector";

export async function parsePdfResume(file: File) {
  try {
    const pdfjsLib = await import("pdfjs-dist");
    // Use CDN worker to avoid bundling issues in Next.js
    pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdn.jsdelivr.net/npm/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`;

    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    const pageTexts: string[] = [];

    for (let i = 1; i <= Math.min(pdf.numPages, 4); i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      const lines = content.items
        .filter((item) => "str" in item && typeof (item as Record<string, unknown>).str === "string")
        .map((item) => (item as { str: string }).str)
        .join(" ");
      pageTexts.push(lines);
    }

    const fullText = pageTexts.join("\n");
    return detectResumeSections(fullText);
  } catch {
    // Fallback: basic binary decode (limited but non-crashing)
    const buffer = await file.arrayBuffer();
    const text = new TextDecoder("utf-8", { fatal: false })
      .decode(buffer)
      .replace(/[^\x20-\x7E\n]+/g, " ");
    return detectResumeSections(text);
  }
}
