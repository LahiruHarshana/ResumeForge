"use client";

import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Download,
  FileCheck2,
  FileText,
  Gauge,
  LayoutTemplate,
  ScanSearch,
  Share2,
  WandSparkles,
} from "lucide-react";
import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/reveal";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { siteConfig } from "@/lib/site-config";

const features = [
  {
    num: "01",
    title: "Generate ATS CVs",
    body: "Start from a clean template, add your details, and generate a recruiter-ready CV that keeps parsing simple.",
    Icon: FileCheck2,
  },
  {
    num: "02",
    title: "Live ATS Score",
    body: "Real-time scoring checks structure, keywords, action verbs, measurable impact, and formatting risks while you edit.",
    Icon: Gauge,
  },
  {
    num: "03",
    title: "AI Writing Assistant",
    body: "Improve summaries and bullets into concise, role-specific language without breaking ATS-friendly structure.",
    Icon: WandSparkles,
  },
  {
    num: "04",
    title: "Clean Export Files",
    body: "Download PDF, DOCX, JSON, and plain text versions designed for job portals, recruiters, and quick edits.",
    Icon: Download,
  },
  {
    num: "05",
    title: "Public Resume URL",
    body: "Publish a clean resume page with QR code sharing and lightweight analytics.",
    Icon: Share2,
  },
];

const stats = [
  { value: "ATS", label: "Clean layouts built for scanners first, then styled for humans." },
  { value: "5+", label: "CV templates with simple sections, readable spacing, and no parser traps." },
  { value: "4x", label: "Faster iteration from draft CV to polished, job-ready export." },
];

const faqItems = [
  {
    q: "Is ResumeForge free?",
    a: "Yes. This build is local-first and free to run. Production integrations can use free tiers of Supabase, Auth.js and AI providers.",
  },
  {
    q: "Does the ATS score guarantee results?",
    a: "No score can guarantee an interview. The scorer gives practical checks for formatting, completeness, keywords, and writing quality while raising your odds.",
  },
  {
    q: "Can I connect Supabase and real auth?",
    a: "Yes. The schema, env template, Auth.js route, and protected route structure are all included and documented.",
  },
  {
    q: "What export formats are supported?",
    a: "PDF, DOCX, JSON, and plain text. Every format is ATS-compliant and ready to attach to any job application.",
  },
];

const marqueeItems = [
  "CV GENERATOR",
  "ATS FRIENDLY CVS",
  "ATS SCORING",
  "AI ASSISTANT",
  "PDF EXPORT",
  "DOCX EXPORT",
  "RESUME SHARING",
  "QR CODE",
  "VERSION HISTORY",
  "INTERVIEW PREP",
  "COVER LETTERS",
  "KEYWORD ANALYSIS",
];

const builderSteps = [
  { label: "Input", value: "Role details + current CV", Icon: FileText },
  { label: "Analyse", value: "Keywords, sections, score", Icon: ScanSearch },
  { label: "Generate", value: "ATS-friendly CV design", Icon: LayoutTemplate },
];

const cvSections = [
  { title: "SUMMARY", lines: ["Product-focused engineer with 5+ years building accessible web platforms."] },
  { title: "EXPERIENCE", lines: ["Led checkout rebuild that improved conversion by 18%.", "Reduced bundle size by 34% across three product areas."] },
  { title: "SKILLS", lines: ["React | Next.js | TypeScript | Accessibility | Performance"] },
];

export default function HomePage() {
  return (
    <main className="bg-background text-foreground overflow-x-hidden">

      {/* NAVIGATION */}
      <nav className="fixed top-0 w-full z-50 border-b border-dashed border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4 md:px-12 relative">
          <Link href="/" className="z-20 text-base font-light uppercase tracking-[0.32em] text-foreground/80">
            {siteConfig.name}
          </Link>
          <div className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-12 text-[10px] font-mono uppercase tracking-[0.22em] text-foreground/70 md:flex">
            {siteConfig.nav.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-foreground transition-colors">
                {item.label}
              </Link>
            ))}
          </div>
          <div className="z-20 flex items-center gap-3">
            <ThemeToggle className="border-foreground/30 text-foreground/70 hover:border-foreground hover:text-foreground" />
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-3 bg-primary text-primary-foreground px-5 py-4 text-[10px] font-medium uppercase tracking-widest transition-colors hover:bg-primary/90 group"
            >
              Open app
              <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero-aura-section relative min-h-screen overflow-hidden bg-background px-6 pb-20 pt-40 md:px-12">
        <div className="hero-aura-field pointer-events-none absolute inset-0" />
        <div className="hero-gradient-overlay pointer-events-none absolute inset-0 opacity-60" />
        <div className="hero-grid-overlay pointer-events-none absolute inset-0 opacity-[0.16] mix-blend-screen" />
        <div className="relative z-10 mx-auto flex min-h-[calc(100vh-10rem)] max-w-[1400px] flex-col justify-end">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-end">
          {/* Headline */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="mb-8 inline-flex items-center gap-3 border border-dashed border-border px-4 py-3 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground"
            >
              <BadgeCheck size={14} strokeWidth={1.4} className="text-foreground/70" />
              ATS-friendly CV generator
            </motion.div>

            <h1 className="text-[clamp(3.2rem,7.2vw,7.6rem)] font-extralight leading-[0.95] tracking-normal uppercase text-foreground">
              <div style={{ overflow: "hidden" }}>
                <motion.div
                  initial={{ y: "120%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                >
                  GENERATE
                </motion.div>
              </div>
              <div style={{ overflow: "hidden" }}>
                <motion.div
                  initial={{ y: "120%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.22 }}
                  className="text-muted-foreground"
                >
                  ATS CVS
                </motion.div>
              </div>
              <div style={{ overflow: "hidden" }}>
                <motion.div
                  initial={{ y: "120%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.34 }}
                >
                  THAT PASS.
                </motion.div>
              </div>
            </h1>

            <motion.p
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.55 }}
              className="mt-10 max-w-2xl text-[clamp(1.125rem,1.5vw,1.5rem)] font-light leading-relaxed text-muted-foreground"
            >
              Build a beautiful CV with the same clean design language you see here: structured sections, ATS-safe formatting, live scoring, AI writing help, and export files ready for job applications.
            </motion.p>

            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.68 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-3 bg-primary text-primary-foreground text-[10px] font-medium uppercase tracking-widest px-8 py-4 hover:bg-primary/90 transition-colors group"
              >
                Generate my CV
                <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/templates"
                className="inline-flex items-center gap-3 bg-transparent text-foreground text-[10px] font-medium uppercase tracking-widest px-8 py-4 border border-dashed border-border hover:border-foreground transition-colors"
              >
                View CV templates
              </Link>
            </motion.div>
          </div>

          {/* CV generator preview */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
              className="relative border border-dashed border-border bg-muted/60 p-4 shadow-soft backdrop-blur md:p-5"
            >
              <div className="mb-4 flex items-center justify-between border-b border-dashed border-border pb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                <span>Live CV Builder</span>
                <span className="text-foreground/70">ATS 92%</span>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {builderSteps.map(({ label, value, Icon }) => (
                  <div key={label} className="border border-dashed border-border p-3">
                    <div className="mb-3 flex h-8 w-8 items-center justify-center border border-dashed border-border text-muted-foreground">
                      <Icon size={15} strokeWidth={1.3} />
                    </div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground">{label}</p>
                    <p className="mt-2 text-xs leading-5 text-foreground/70">{value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 grid gap-4 md:grid-cols-[0.72fr_1fr]">
                <div className="space-y-3 border border-dashed border-border p-4">
                  <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground">
                    <span>Optimisation</span>
                    <span>Ready</span>
                  </div>
                  {[
                    ["Keywords", "96%"],
                    ["Structure", "100%"],
                    ["Readability", "91%"],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <div className="mb-2 flex justify-between text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                        <span>{label}</span>
                        <span>{value}</span>
                      </div>
                      <div className="h-1 bg-border">
                        <div
                          className="h-full bg-foreground"
                          style={{ width: value }}
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  ))}
                  <div className="border-t border-dashed border-border pt-3 text-xs leading-5 text-muted-foreground">
                    Generated with simple headings, plain text bullets, measurable outcomes, and export-safe spacing.
                  </div>
                </div>

                <div className="bg-[#f9f9fa] p-5 text-black">
                  <div className="border-b border-neutral-200 pb-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h2 className="text-2xl font-semibold tracking-normal text-black">Alex Morgan</h2>
                        <p className="mt-1 text-xs font-medium uppercase tracking-[0.16em] text-emerald-700">
                          Software Engineer
                        </p>
                      </div>
                      <div className="border border-neutral-300 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-neutral-500">
                        ATS CV
                      </div>
                    </div>
                    <p className="mt-3 text-[10px] uppercase tracking-[0.12em] text-neutral-500">
                      alex@example.com | +1 555 0182 | Remote
                    </p>
                  </div>
                  <div className="mt-4 space-y-4">
                    {cvSections.map((section) => (
                      <section key={section.title}>
                        <h3 className="mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-700">
                          {section.title}
                        </h3>
                        <div className="space-y-1.5 text-xs leading-5 text-neutral-700">
                          {section.lines.map((line) => (
                            <p key={line}>{line}</p>
                          ))}
                        </div>
                      </section>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
        </div>
      </section>

      {/* MARQUEE */}
      <section className="border-y border-dashed border-border overflow-hidden py-5 bg-background w-full">
        <div className="animate-marquee flex whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          {[0, 1].map((pass) => (
            <div key={pass} className="flex items-center mr-12" aria-hidden={pass > 0}>
              {marqueeItems.map((item) => (
                <span key={item} className="flex items-center">
                  {item}
                  <span className="mx-6 text-border">/</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="border-b border-dashed border-border pt-32 pb-32 px-6 md:px-12 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="border-b border-dashed border-border mb-16 pb-4 overflow-hidden">
            <Reveal>
              <span className="uppercase text-[10px] text-muted-foreground tracking-widest font-mono">
                001. Features
              </span>
            </Reveal>
          </div>

          <div className="flex flex-col">
            {features.map(({ num, title, body, Icon }, i) => (
              <Reveal key={title} delay={i * 0.08}>
                <div className="group flex flex-col md:flex-row border-b border-dashed border-border py-12 lg:py-16 gap-8 items-start md:items-center justify-between hover:bg-foreground/[0.02] transition-colors duration-500 relative overflow-hidden">
                  <div className="md:w-[60%] flex flex-col gap-5 z-10">
                    <div className="flex flex-col gap-4 md:flex-row md:items-start md:gap-8">
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{num}</span>
                      <h3 className="text-[clamp(2rem,4vw,3.5rem)] uppercase font-light text-foreground tracking-normal leading-[1.05] group-hover:text-foreground/70 transition-colors duration-300">
                        {title}
                      </h3>
                    </div>
                    <p className="text-[clamp(1rem,1.2vw,1.125rem)] font-light text-muted-foreground max-w-xl leading-relaxed">
                      {body}
                    </p>
                  </div>
                  <div className="w-20 h-20 border border-dashed border-border flex items-center justify-center text-muted-foreground group-hover:border-foreground/50 group-hover:text-foreground/60 transition-all duration-500 z-10">
                    <Icon size={28} strokeWidth={1} />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT / STATS — intentionally always light in both modes */}
      <section className="bg-section-alt pt-32 pb-32 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="border-b border-dashed border-neutral-300 mb-16 pb-4 overflow-hidden">
            <Reveal>
              <span className="uppercase text-[10px] text-neutral-500 tracking-widest font-mono">
                002. About
              </span>
            </Reveal>
          </div>

          <Reveal>
            <h2 className="text-[clamp(2.5rem,5vw,5.5rem)] leading-[0.95] uppercase font-medium text-black tracking-normal max-w-5xl mb-16">
              A CV generator that looks sharp and stays scanner-friendly.
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4">
            {stats.map(({ value, label }, i) => (
              <Reveal key={value} delay={i * 0.1}>
                <div className="flex flex-col">
                  <span className="text-[clamp(4rem,8vw,7rem)] leading-none font-light text-black tracking-normal mb-4">
                    {value}
                  </span>
                  <p className="text-[clamp(1.125rem,1.5vw,1.375rem)] font-light text-neutral-600 leading-relaxed">
                    {label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Resume generation preview */}
          <Reveal className="mt-16">
            <div className="grid gap-6 lg:grid-cols-[0.8fr_1fr]">
              <div className="border border-dashed border-neutral-300 bg-white p-6">
                <div className="mb-8 flex items-center justify-between border-b border-dashed border-neutral-300 pb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                  <span>From draft</span>
                  <span>To generated CV</span>
                </div>
                <div className="space-y-4 text-sm leading-7 text-neutral-600">
                  <p className="border-l border-neutral-300 pl-4">
                    Paste an old CV or start fresh. The builder turns scattered details into clear ATS sections.
                  </p>
                  <p className="border-l border-neutral-300 pl-4">
                    It suggests stronger bullets, checks missing keywords, and keeps the final layout simple to parse.
                  </p>
                </div>
              </div>

              <div className="bg-white p-8 text-black border border-dashed border-neutral-300">
                <div className="border-b border-neutral-200 pb-5 mb-5">
                  <h2 className="text-2xl font-bold text-black">Alex Morgan</h2>
                  <p className="text-emerald-700 text-sm font-medium mt-1">Software Engineer</p>
                  <p className="mt-2 text-xs text-neutral-500">alex@example.com | +1 555 0182 | Remote</p>
                </div>
                <div className="space-y-4 text-xs text-neutral-700 leading-6">
                  <section>
                    <h3 className="font-bold uppercase tracking-wide text-emerald-700 mb-1">Summary</h3>
                    <p>Product-minded engineer building fast, accessible applications with measurable outcomes.</p>
                  </section>
                  <section>
                    <h3 className="font-bold uppercase tracking-wide text-emerald-700 mb-1">Experience</h3>
                    <p className="font-semibold">Frontend Engineer, Northstar Labs</p>
                    <ul className="list-disc pl-4 mt-1 space-y-0.5">
                      <li>Improved page load performance by 42%.</li>
                      <li>Built reusable components used by 12,000 monthly users.</li>
                    </ul>
                  </section>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal className="mt-12 flex justify-start">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-3 bg-black text-white text-[10px] font-medium uppercase tracking-widest px-10 py-5 hover:bg-zinc-800 transition-colors group"
            >
              Generate CV
              <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* FAQ — intentionally always light in both modes */}
      <section className="bg-section-alt pt-0 pb-32 px-6 md:px-12 border-t border-dashed border-neutral-300">
        <div className="max-w-6xl mx-auto pt-32">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] lg:gap-44 gap-16 items-start">
            <div>
              <div className="border-b border-dashed border-neutral-300 mb-8 pb-4 overflow-hidden">
                <Reveal>
                  <span className="uppercase text-[10px] text-neutral-500 tracking-widest font-mono">
                    003. FAQ
                  </span>
                </Reveal>
              </div>
              <Reveal>
                <h2 className="text-[clamp(2.5rem,5vw,5.5rem)] uppercase leading-[1.05] font-normal text-black tracking-normal mb-8">
                  Frequent<br />Questions
                </h2>
              </Reveal>
              <Reveal>
                <p className="text-[clamp(1rem,1.2vw,1.125rem)] font-light text-neutral-600 leading-relaxed">
                  Everything you need to know about ResumeForge, ATS scoring, and how to get the most from the builder.
                </p>
              </Reveal>
            </div>

            <div className="flex flex-col">
              {faqItems.map(({ q, a }, i) => (
                <Reveal key={q} delay={i * 0.08}>
                  <details className="group cursor-pointer border-b border-dashed border-neutral-300 py-8" open={i === 0}>
                    <summary className="flex items-center justify-between list-none [&::-webkit-details-marker]:hidden text-[clamp(1.125rem,1.5vw,1.375rem)] uppercase font-medium text-black tracking-normal">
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
      </section>

      {/* CTA */}
      <section className="pt-32 pb-32 px-6 md:px-12 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="border-b border-dashed border-border mb-16 pb-4 overflow-hidden">
            <Reveal>
              <span className="uppercase text-[10px] text-muted-foreground tracking-widest font-mono">
                004. Get Started
              </span>
            </Reveal>
          </div>
          <Reveal>
            <h2 className="text-[clamp(3.5rem,8vw,8rem)] font-light leading-[0.95] tracking-normal uppercase text-foreground mb-8">
              GENERATE YOUR CV.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-[clamp(1.125rem,1.5vw,1.5rem)] font-light text-muted-foreground max-w-xl leading-relaxed mb-12">
              Your next application starts with a CV that is beautiful to read and simple for ATS systems to parse.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-3 bg-primary text-primary-foreground text-[10px] font-medium uppercase tracking-widest px-10 py-5 hover:bg-primary/90 transition-colors group"
            >
              Open CV builder
              <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-background px-6 md:px-12 pb-12">
        <div className="max-w-6xl mx-auto">
          <div className="bg-surface p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
              <div className="flex flex-col">
                <div className="border-b border-dashed border-border mb-4 pb-4">
                  <h3 className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Navigate</h3>
                </div>
                <ul className="flex flex-col gap-3">
                  {siteConfig.nav.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="text-[clamp(1rem,1.2vw,1.125rem)] uppercase font-light text-foreground/70 hover:text-foreground transition-colors tracking-normal"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col">
                <div className="border-b border-dashed border-border mb-4 pb-4">
                  <h3 className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Contact</h3>
                </div>
                <ul className="flex flex-col gap-3 font-mono text-[10px] tracking-widest uppercase">
                  <li>
                    <a href={siteConfig.links.feedback} className="text-muted-foreground hover:text-foreground transition-colors">
                      feedback@resumeforge.local
                    </a>
                  </li>
                </ul>
              </div>

              <div className="md:col-span-2 flex items-end">
                <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
                  Free forever | No credit card required | Local-first data
                </p>
              </div>
            </div>

            <div className="border-t border-dashed border-border pt-6 flex items-center justify-between">
              <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
                (c) {new Date().getFullYear()} ResumeForge
              </p>
              <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
                All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
