import { Gauge, Import, Share2, WandSparkles, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

const items: { num: string; title: string; body: string; Icon: LucideIcon }[] = [
  {
    num: "01",
    title: "ATS Scoring",
    body: "Real-time score, category breakdown, action verbs, metrics, and keyword checks — see exactly where your resume falls short.",
    Icon: Gauge,
  },
  {
    num: "02",
    title: "AI Assistant",
    body: "Generate summaries, improve writing, draft cover letters, and prepare for interviews — powered by Gemini and Groq.",
    Icon: WandSparkles,
  },
  {
    num: "03",
    title: "Import / Export",
    body: "PDF and DOCX import, plus PDF, DOCX, JSON, and plain text export. Every format is ATS-compliant.",
    Icon: Import,
  },
  {
    num: "04",
    title: "Public Sharing",
    body: "Share a public resume URL with QR code and lightweight analytics. Control visibility per resume.",
    Icon: Share2,
  },
];

export default function FeaturesPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Nav spacer */}
      <div className="h-24" />

      <div className="max-w-6xl mx-auto px-6 md:px-12 py-16">
        <div className="border-b border-dashed border-border mb-16 pb-4 overflow-hidden">
          <Reveal>
            <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">
              Features
            </span>
          </Reveal>
        </div>

        <Reveal>
          <h1 className="text-[clamp(2.5rem,6vw,6rem)] font-light uppercase leading-[0.95] tracking-tight text-foreground mb-16">
            What We&apos;ve Built.
          </h1>
        </Reveal>

        <div className="flex flex-col">
          {items.map(({ num, title, body, Icon }, i) => (
            <Reveal key={title} delay={i * 0.08}>
              <div className="group flex flex-col md:flex-row border-b border-dashed border-border py-12 lg:py-16 gap-8 items-start md:items-center justify-between hover:bg-foreground/[0.02] transition-colors duration-500 relative overflow-hidden">
                <div className="flex items-start gap-6 md:w-[65%] z-10">
                  <span className="font-mono text-[10px] text-zinc-600 pt-2 uppercase tracking-widest flex-shrink-0">
                    ({num})
                  </span>
                  <div className="flex flex-col gap-4">
                    <h3 className="text-[clamp(2rem,4vw,3.5rem)] uppercase font-light text-foreground tracking-tight leading-[1.05] group-hover:translate-x-4 transition-transform duration-300">
                      {title}
                    </h3>
                    <p className="text-[clamp(1rem,1.2vw,1.125rem)] font-light text-zinc-400 leading-relaxed">
                      {body}
                    </p>
                  </div>
                </div>
                <div className="w-16 h-16 border border-dashed border-border flex items-center justify-center text-zinc-600 group-hover:border-zinc-500 group-hover:text-foreground/70 transition-all duration-500 z-10 group-hover:rotate-90">
                  <Icon size={24} strokeWidth={1} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </main>
  );
}
