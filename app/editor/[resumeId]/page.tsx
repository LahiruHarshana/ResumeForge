import { EditorShell } from "@/components/editor/editor-shell";

export default async function EditorPage({ params }: { params: Promise<{ resumeId: string }> }) {
  const { resumeId } = await params;
  return <EditorShell resumeId={resumeId} />;
}
