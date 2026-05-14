import { Reveal } from "@/components/ui/reveal";

const items = [
  {
    q: "Is ResumeForge free?",
    a: "Yes. This build is local-first and free to run. Production integrations can use free tiers of Supabase, Auth.js and AI providers.",
  },
  {
    q: "Does the ATS score guarantee results?",
    a: "No score can guarantee an interview. The scorer gives practical checks for formatting, completeness, keywords, and writing quality — raising your odds against automated filters.",
  },
  {
    q: "Can I connect Supabase and real auth?",
    a: "Yes. The schema, env template, Auth.js route, and protected route structure are all included and documented in the project.",
  },
  {
    q: "What export formats are supported?",
    a: "PDF, DOCX, JSON, and plain text. Every format is ATS-compliant and ready to attach to any job application workflow.",
  },
  {
    q: "Where is my data stored?",
    a: "In demo mode all data lives in your browser's localStorage. Connect Supabase in production to get cloud persistence and multi-device sync.",
  },
  {
    q: "Can I import an existing resume?",
    a: "Yes. The PDF and DOCX import foundation is included. It parses your existing resume and pre-fills the editor sections.",
  },
];

export default function FAQPage() {
  return (
    <main className="min-h-screen bg-[#f9f9fa] text-black">
      <div className="h-24" />

      <div className="max-w-6xl mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] lg:gap-44 gap-16 items-start">
          {/* Left */}
          <div className="">
            <div className="border-b border-dashed border-neutral-300 mb-8 pb-4 overflow-hidden">
              <Reveal>
                <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500">FAQ</span>
              </Reveal>
            </div>
            <Reveal>
              <h1 className="text-[clamp(2.5rem,5vw,5.5rem)] uppercase leading-[1.05] font-normal text-black tracking-tight mb-8">
                Frequent<br />Questions
              </h1>
            </Reveal>
            <Reveal>
              <p className="text-[clamp(1rem,1.2vw,1.125rem)] font-light text-neutral-600 leading-relaxed">
                Everything you need to know about ResumeForge, ATS scoring, and how to get the most from the builder.
              </p>
            </Reveal>
          </div>

          {/* Right */}
          <div className="flex flex-col">
            {items.map(({ q, a }, i) => (
              <Reveal key={q} delay={i * 0.06}>
                <details
                  className="group cursor-pointer border-b border-dashed border-neutral-300 py-8"
                  open={i === 0}
                >
                  <summary className="flex items-center justify-between list-none [&::-webkit-details-marker]:hidden text-[clamp(1.125rem,1.5vw,1.375rem)] uppercase font-medium text-black tracking-tight">
                    <span>{q}</span>
                    <span className="group-open:rotate-45 transition-transform duration-300 text-neutral-400 ml-4 flex-shrink-0">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M12 5v14" />
                        <path d="M5 12h14" />
                      </svg>
                    </span>
                  </summary>
                  <p className="mt-6 text-[clamp(1rem,1.2vw,1.125rem)] font-light text-neutral-600 leading-relaxed">
                    {a}
                  </p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
