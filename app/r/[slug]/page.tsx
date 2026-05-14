import { PublicResumePage } from "./public-resume-page";

export default async function ResumePublicRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <PublicResumePage slug={slug} />;
}
