import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { templates } from "@/lib/templates/registry";
import { Reveal } from "@/components/ui/reveal";

export default function TemplatesPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="h-24" />

      <div className="max-w-6xl mx-auto px-6 md:px-12 py-16">
        {/* Header */}
        <div className="border-b border-dashed border-border mb-16 pb-4 flex flex-col md:flex-row md:items-end justify-between gap-4 overflow-hidden">
          <Reveal>
            <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">
              Templates
            </span>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] md:items-end mb-16 gap-8">
          <Reveal>
            <h1 className="text-[clamp(2.5rem,6vw,6rem)] font-light uppercase leading-[0.95] tracking-tight text-foreground">
              Choose Your Template.
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 max-w-xs text-right">
              All templates are ATS-optimised and fully customisable in the editor.
            </p>
          </Reveal>
        </div>

        {/* Desktop interactive list */}
        <div className="hidden md:flex flex-col">
          {templates.map(({ id, name, category, description, atsRating }, i) => (
            <Reveal key={id} delay={i * 0.07}>
              <div className="group flex items-center justify-between border-b border-dashed border-border py-10 cursor-pointer hover:bg-foreground/[0.02] transition-colors duration-300 overflow-visible relative">
                <div className="flex items-start gap-6 z-10">
                  <span className="font-mono text-[10px] text-zinc-600 pt-2 uppercase tracking-widest flex-shrink-0">
                    ({String(i + 1).padStart(2, "0")})
                  </span>
                  <div className="flex flex-col gap-2">
                    <h2 className="text-xl font-normal text-foreground tracking-tight group-hover:translate-x-4 transition-transform duration-300 uppercase">
                      {name}
                    </h2>
                    <p className="text-sm font-light text-zinc-500">{description}</p>
                    <div className="flex items-center gap-4 mt-1">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-600">
                        {category}
                      </span>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-600">
                        ATS {atsRating}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="z-10 text-zinc-600 group-hover:text-foreground transition-colors group-hover:rotate-90 duration-300">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M12 5v14" />
                    <path d="M5 12h14" />
                  </svg>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Mobile card grid */}
        <div className="flex md:hidden flex-col gap-4">
          {templates.map(({ id, name, category, description, atsRating }, i) => (
            <Reveal key={id} delay={i * 0.07}>
              <div className="border border-dashed border-border p-6 hover:bg-foreground/[0.02] transition-colors">
                <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-2">{category}</p>
                <h2 className="text-lg font-light uppercase tracking-tight text-foreground mb-2">{name}</h2>
                <p className="text-sm font-light text-zinc-500 mb-3">{description}</p>
                <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-600">ATS {atsRating}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-3 bg-white text-black text-[10px] font-medium uppercase tracking-widest px-10 py-5 hover:bg-zinc-200 transition-colors group"
          >
            Use a template
            <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </Reveal>
      </div>
    </main>
  );
}
