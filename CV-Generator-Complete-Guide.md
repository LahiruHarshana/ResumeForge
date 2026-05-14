# 🚀 ResumeForge - Next-Gen ATS-Friendly CV Generator Platform

> **Complete Build Guide** | Next.js 15 + TypeScript | 100% FREE Tools Only
>
> Build a **market-disrupting** AI-powered resume builder that competes with Resume.io, Zety, Enhancv — but **better, smarter, and completely free to run**.

---

## 📑 Table of Contents

1. [Vision & Why This Is Different](#1-vision--why-this-is-different)
2. [Complete Feature List](#2-complete-feature-list)
3. [Tech Stack — All FREE](#3-tech-stack--all-free)
4. [Project Architecture](#4-project-architecture)
5. [Folder Structure](#5-folder-structure)
6. [Database Schema](#6-database-schema)
7. [Step-by-Step Setup Guide](#7-step-by-step-setup-guide)
8. [Core Features Implementation](#8-core-features-implementation)
9. [AI Integration (Free APIs)](#9-ai-integration-free-apis)
10. [PDF Generation Strategy](#10-pdf-generation-strategy)
11. [ATS Scoring Algorithm](#11-ats-scoring-algorithm)
12. [Template System Design](#12-template-system-design)
13. [Authentication & Security](#13-authentication--security)
14. [Deployment (Free Tier)](#14-deployment-free-tier)
15. [SEO & Performance](#15-seo--performance)
16. [Roadmap & Milestones](#16-roadmap--milestones)
17. [Free Resources & APIs](#17-free-resources--apis)

---

## 1. Vision & Why This Is Different

### 🎯 The Vision
**ResumeForge** — An AI-first, ATS-optimized resume builder where users go from blank page to job-ready CV in **under 10 minutes**, with **real-time ATS feedback** and **job-description-aware suggestions** that competitors charge $30+/month for.

### 🔥 What Makes It DIFFERENT

Most resume builders (Resume.io, Zety, Canva) are just **form-fillers with templates**. ResumeForge will have:

| Feature | Competitors | ResumeForge |
|---------|-------------|-------------|
| Real-time ATS Score | ❌ Paid only | ✅ Free, live, with detailed breakdown |
| AI Content Suggestions | ❌ Paid ($30/mo) | ✅ Free (Groq/Gemini) |
| Job Description Matcher | ❌ Premium | ✅ Free with keyword density heatmap |
| LinkedIn Import | ⚠️ Limited | ✅ Full PDF parsing |
| Multi-format Export | PDF only (free) | ✅ PDF, DOCX, JSON, plain text, HTML |
| Public Shareable URL | ❌ | ✅ Custom slug + analytics |
| Version History | ❌ | ✅ Unlimited versions |
| Cover Letter AI | ❌ Premium | ✅ Free, context-aware |
| Interview Prep | ❌ | ✅ AI generates Q&A from your CV |
| Skills Gap Analysis | ❌ | ✅ Compare CV vs job posting |
| Grammar Check | ❌ | ✅ LanguageTool integration |
| Pricing | $30/mo | **FREE Forever** |

---

## 2. Complete Feature List

### 🟢 CORE Features (MVP — Phase 1)

- ✅ User authentication (email, Google, GitHub)
- ✅ Drag-and-drop CV builder
- ✅ Real-time live preview (side-by-side)
- ✅ 15+ ATS-friendly templates
- ✅ Sections: Personal info, Summary, Experience, Education, Skills, Projects, Certifications, Languages, Awards, Publications, Volunteer work, References, Custom sections
- ✅ Multiple themes per template (color, font, spacing)
- ✅ PDF export (high-quality, ATS-readable)
- ✅ Auto-save (every 3 seconds)
- ✅ Mobile responsive editor

### 🔵 ADVANCED Features (Phase 2)

- ✅ **Real-time ATS Score** (0–100) with detailed breakdown
- ✅ **AI Content Generator** (job titles, bullet points, summaries)
- ✅ **Job Description Matcher** — paste JD, get keyword match %
- ✅ **AI Bullet Point Improver** — rewrite weak bullets using STAR/CAR
- ✅ **Grammar & Spell Checker** (LanguageTool API — free)
- ✅ **Multi-language CV** (English, Sinhala, Tamil, Spanish, French, German, etc.)
- ✅ **DOCX Export** (Word format)
- ✅ **JSON Export/Import** (portability)
- ✅ **Plain text export** (for online forms)
- ✅ **Cover Letter Builder** (AI-powered, tailored to job)
- ✅ **LinkedIn PDF Import** — upload exported LinkedIn PDF, auto-fill CV
- ✅ **Resume parsing** — upload existing PDF/DOCX, extract & rebuild

### 🟣 UNIQUE Differentiators (Phase 3 — These will go viral)

- 🌟 **Public Resume URL** — `resumeforge.app/u/yourname` with theme, password protection, analytics
- 🌟 **CV Analytics** — see who viewed your CV, when, from where
- 🌟 **QR Code on CV** — links to your interactive online resume
- 🌟 **AI Interview Prep** — generates probable interview questions from your CV
- 🌟 **Skills Gap Analyzer** — paste 5 job descriptions, AI tells you what skills you lack
- 🌟 **Salary Insight** — based on your experience + location (free API: Adzuna)
- 🌟 **Portfolio Integration** — embed GitHub repos, dribbble shots, Behance
- 🌟 **Version History** — Git-like commits with diff view
- 🌟 **Template Marketplace** — community-submitted templates
- 🌟 **Resume Roast Mode** 🔥 — AI brutally critiques your CV (viral feature!)
- 🌟 **Compare Mode** — see two versions side-by-side
- 🌟 **A/B Testing** — track which CV gets more responses
- 🌟 **Voice-to-CV** — speak your experience, AI writes bullets (Web Speech API)
- 🌟 **Dark/Light/System theme** + custom accent colors
- 🌟 **Keyboard shortcuts** (Cmd+S save, Cmd+P preview, etc.)
- 🌟 **Offline mode** (PWA with service workers)
- 🌟 **Browser Extension** — autofill CV from job postings

### 🟡 NICE-TO-HAVE (Phase 4)

- Reference letter generator
- Email signature generator
- Business card generator from CV data
- Networking message templates (LinkedIn outreach)
- Job tracker integration (Kanban board)
- Resume A/B testing dashboard
- Webhook integrations
- API access (developer mode)

---

## 3. Tech Stack — All FREE

### 🏗️ Core Framework
| Tool | Purpose | Free Tier |
|------|---------|-----------|
| **Next.js 15** | Full-stack framework (App Router) | ✅ Open source |
| **TypeScript** | Type safety | ✅ Open source |
| **React 19** | UI library | ✅ Open source |
| **Tailwind CSS 4** | Styling | ✅ Open source |
| **shadcn/ui** | Component library (copy-paste) | ✅ Open source |
| **Framer Motion** | Animations | ✅ Open source |
| **Lucide React** | Icons (2000+) | ✅ Open source |

### 💾 Database & Backend
| Tool | Purpose | Free Tier |
|------|---------|-----------|
| **Supabase** | PostgreSQL + Auth + Storage | ✅ 500MB DB, 1GB storage, 50K MAU |
| **Neon** (alternative) | Serverless Postgres | ✅ 0.5GB storage, 191.9 compute hrs |
| **MongoDB Atlas** (alternative) | NoSQL | ✅ 512MB cluster |
| **Drizzle ORM** | Type-safe SQL | ✅ Open source |
| **Prisma** (alternative) | ORM | ✅ Open source |

### 🔐 Authentication
| Tool | Purpose | Free Tier |
|------|---------|-----------|
| **Auth.js (NextAuth v5)** | Auth solution | ✅ Open source |
| **Supabase Auth** (alternative) | Built-in auth | ✅ 50K MAU free |
| **Clerk** (alternative) | Drop-in auth | ✅ 10K MAU free |

### 📝 Forms & Validation
| Tool | Purpose | Free Tier |
|------|---------|-----------|
| **React Hook Form** | Form state | ✅ Open source |
| **Zod** | Schema validation | ✅ Open source |
| **@hookform/resolvers** | RHF + Zod bridge | ✅ Open source |

### 🎨 State Management
| Tool | Purpose | Free Tier |
|------|---------|-----------|
| **Zustand** | Global state (recommended) | ✅ Open source |
| **Jotai** (alternative) | Atomic state | ✅ Open source |
| **TanStack Query** | Server state | ✅ Open source |

### 🤖 AI (FREE!)
| Tool | Purpose | Free Tier |
|------|---------|-----------|
| **Groq** | Llama 3.3 70B inference (fastest!) | ✅ Generous free tier |
| **Google Gemini API** | Gemini 2.0 Flash | ✅ 15 RPM, 1500/day free |
| **Mistral API** | Mistral Small | ✅ Free tier available |
| **Hugging Face Inference API** | Many models | ✅ Free with rate limits |
| **OpenRouter** | Multiple models gateway | ✅ Free models available |
| **Vercel AI SDK** | Unified AI interface | ✅ Open source |

### 📄 PDF/DOCX Generation
| Tool | Purpose | Free Tier |
|------|---------|-----------|
| **@react-pdf/renderer** | React → PDF (best for templates) | ✅ Open source |
| **pdf-lib** | PDF manipulation | ✅ Open source |
| **docx** (npm package) | Generate DOCX | ✅ Open source |
| **jsPDF** | Client-side PDF | ✅ Open source |
| **Puppeteer + @sparticuz/chromium** | Server-side PDF (Vercel-compatible) | ✅ Open source |

### 🔧 Utilities
| Tool | Purpose | Free Tier |
|------|---------|-----------|
| **dnd-kit** | Drag & drop | ✅ Open source |
| **react-dropzone** | File uploads | ✅ Open source |
| **pdf-parse** / **pdfjs-dist** | PDF text extraction | ✅ Open source |
| **mammoth.js** | DOCX → HTML | ✅ Open source |
| **date-fns** | Date utilities | ✅ Open source |
| **qrcode** | QR code generation | ✅ Open source |
| **slugify** | URL slugs | ✅ Open source |

### 🌐 External Free APIs
| API | Purpose | Free Tier |
|-----|---------|-----------|
| **LanguageTool** | Grammar/spell check | ✅ 20 req/min free |
| **Adzuna** | Job listings & salary data | ✅ 1000 calls/month |
| **REST Countries** | Country/flag data | ✅ Unlimited |
| **GitHub API** | Portfolio integration | ✅ 60 req/hr unauthenticated |
| **Unsplash API** | Stock photos for cover letters | ✅ 50 req/hr |

### ☁️ Hosting & Infrastructure
| Tool | Purpose | Free Tier |
|------|---------|-----------|
| **Vercel** | Hosting + Edge functions | ✅ Hobby plan (100GB bandwidth) |
| **Cloudflare Pages** (alt) | Static + Workers | ✅ Unlimited bandwidth |
| **Cloudinary** | Image hosting/optimization | ✅ 25GB storage, 25K transformations |
| **UploadThing** | File uploads | ✅ 2GB free |
| **Resend** | Transactional emails | ✅ 3000 emails/month, 100/day |
| **Sentry** | Error tracking | ✅ 5K events/month |
| **PostHog** | Product analytics | ✅ 1M events/month |
| **Plausible Cloud** | Privacy analytics (paid) — use **Umami** instead | ✅ Self-host free |

---

## 4. Project Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    CLIENT (Browser)                      │
│  Next.js App Router • React 19 • Zustand • TanStack     │
└─────────────────────┬───────────────────────────────────┘
                      │
        ┌─────────────┴─────────────┐
        │                           │
        ▼                           ▼
┌──────────────────┐      ┌──────────────────────┐
│  Edge Runtime    │      │   Server Actions     │
│  (Middleware,    │      │   (Mutations, DB)    │
│   Auth checks)   │      │                      │
└────────┬─────────┘      └──────────┬───────────┘
         │                           │
         └─────────────┬─────────────┘
                       │
        ┌──────────────┼──────────────┐
        │              │              │
        ▼              ▼              ▼
┌─────────────┐ ┌─────────────┐ ┌────────────┐
│  Supabase   │ │ Groq/Gemini │ │  Vercel    │
│  Postgres   │ │  AI APIs    │ │   Blob     │
│  + Auth     │ │             │ │  Storage   │
└─────────────┘ └─────────────┘ └────────────┘
```

### 🧠 Key Architectural Decisions

1. **Server Components First** — Use RSC by default, client components only when needed (forms, interactivity)
2. **Server Actions** for mutations — no need for separate API routes for most things
3. **Edge Runtime** for middleware (auth checks, redirects)
4. **Streaming UI** with Suspense — show partial CV while AI generates
5. **Optimistic Updates** for snappy UX (auto-save feels instant)
6. **Web Workers** for heavy client-side work (PDF generation, ATS scoring)
7. **PWA** with offline support — users can edit CVs offline

---

## 5. Folder Structure

```
resumeforge/
├── app/
│   ├── (marketing)/              # Public pages (landing, pricing, blog)
│   │   ├── page.tsx
│   │   ├── features/page.tsx
│   │   ├── templates/page.tsx
│   │   └── blog/[slug]/page.tsx
│   │
│   ├── (auth)/                   # Auth flows
│   │   ├── login/page.tsx
│   │   ├── signup/page.tsx
│   │   └── forgot-password/page.tsx
│   │
│   ├── dashboard/                # Authenticated app
│   │   ├── layout.tsx
│   │   ├── page.tsx              # Resume list
│   │   ├── new/page.tsx          # Template chooser
│   │   ├── settings/page.tsx
│   │   └── analytics/page.tsx
│   │
│   ├── editor/[resumeId]/        # The main editor
│   │   ├── page.tsx
│   │   ├── layout.tsx
│   │   └── preview/page.tsx
│   │
│   ├── u/[username]/             # Public CV pages
│   │   └── page.tsx
│   │
│   ├── api/                      # API routes (only when needed)
│   │   ├── ai/
│   │   │   ├── generate/route.ts
│   │   │   ├── improve/route.ts
│   │   │   └── ats-score/route.ts
│   │   ├── pdf/route.ts
│   │   ├── docx/route.ts
│   │   └── webhooks/route.ts
│   │
│   ├── layout.tsx
│   ├── globals.css
│   └── middleware.ts
│
├── components/
│   ├── ui/                       # shadcn/ui components
│   ├── editor/
│   │   ├── sections/             # Form sections (Experience, Edu, etc.)
│   │   ├── preview/              # Live preview component
│   │   ├── toolbar/
│   │   ├── ats-panel/
│   │   └── ai-assistant/
│   ├── templates/                # All CV templates
│   │   ├── modern/
│   │   ├── minimal/
│   │   ├── creative/
│   │   ├── executive/
│   │   └── ...
│   ├── marketing/
│   └── shared/
│
├── lib/
│   ├── ai/
│   │   ├── groq.ts
│   │   ├── gemini.ts
│   │   └── prompts.ts            # All AI prompts centralized
│   ├── db/
│   │   ├── schema.ts             # Drizzle schema
│   │   ├── queries.ts
│   │   └── client.ts
│   ├── pdf/
│   │   ├── generator.ts
│   │   └── templates/
│   ├── ats/
│   │   ├── scorer.ts             # ATS scoring engine
│   │   ├── keywords.ts
│   │   └── analyzer.ts
│   ├── parsers/
│   │   ├── pdf-parser.ts
│   │   ├── docx-parser.ts
│   │   └── linkedin-parser.ts
│   ├── auth.ts
│   ├── utils.ts
│   └── constants.ts
│
├── stores/                       # Zustand stores
│   ├── resume-store.ts
│   ├── editor-store.ts
│   └── ui-store.ts
│
├── hooks/
│   ├── use-autosave.ts
│   ├── use-ats-score.ts
│   ├── use-ai.ts
│   └── use-shortcuts.ts
│
├── types/
│   ├── resume.ts
│   ├── template.ts
│   └── ats.ts
│
├── public/
│   ├── templates/                # Template preview images
│   └── icons/
│
├── drizzle/                      # DB migrations
├── tests/
├── .env.local
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## 6. Database Schema

Using **Drizzle ORM** with **Supabase Postgres**:

```typescript
// lib/db/schema.ts
import { pgTable, text, timestamp, jsonb, integer, boolean, uuid, pgEnum } from 'drizzle-orm/pg-core';

export const planEnum = pgEnum('plan', ['free', 'pro']); // Pro is just for future

export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: text('email').notNull().unique(),
  name: text('name'),
  username: text('username').unique(),     // for public CV URL
  avatarUrl: text('avatar_url'),
  plan: planEnum('plan').default('free'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const resumes = pgTable('resumes', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  title: text('title').notNull(),           // e.g. "Software Engineer - Google"
  templateId: text('template_id').notNull(),
  themeId: text('theme_id').notNull(),
  data: jsonb('data').$type<ResumeData>().notNull(),  // entire CV content
  isPublic: boolean('is_public').default(false),
  publicSlug: text('public_slug').unique(),
  passwordHash: text('password_hash'),      // optional password protect
  views: integer('views').default(0),
  atsScore: integer('ats_score'),           // last calculated
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const resumeVersions = pgTable('resume_versions', {
  id: uuid('id').primaryKey().defaultRandom(),
  resumeId: uuid('resume_id').notNull().references(() => resumes.id, { onDelete: 'cascade' }),
  data: jsonb('data').$type<ResumeData>().notNull(),
  message: text('message'),                 // commit message
  createdAt: timestamp('created_at').defaultNow(),
});

export const coverLetters = pgTable('cover_letters', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  resumeId: uuid('resume_id').references(() => resumes.id),
  title: text('title').notNull(),
  content: text('content').notNull(),
  jobDescription: text('job_description'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const resumeAnalytics = pgTable('resume_analytics', {
  id: uuid('id').primaryKey().defaultRandom(),
  resumeId: uuid('resume_id').notNull().references(() => resumes.id, { onDelete: 'cascade' }),
  visitorId: text('visitor_id'),            // anonymous fingerprint
  country: text('country'),
  referrer: text('referrer'),
  userAgent: text('user_agent'),
  viewedAt: timestamp('viewed_at').defaultNow(),
});

export const jobMatches = pgTable('job_matches', {
  id: uuid('id').primaryKey().defaultRandom(),
  resumeId: uuid('resume_id').notNull().references(() => resumes.id, { onDelete: 'cascade' }),
  jobTitle: text('job_title'),
  jobDescription: text('job_description').notNull(),
  matchScore: integer('match_score'),
  missingKeywords: jsonb('missing_keywords').$type<string[]>(),
  suggestions: jsonb('suggestions').$type<string[]>(),
  createdAt: timestamp('created_at').defaultNow(),
});

// TypeScript types for resume data
export type ResumeData = {
  personalInfo: {
    fullName: string;
    title: string;
    email: string;
    phone: string;
    location: string;
    website?: string;
    linkedin?: string;
    github?: string;
    photo?: string;
  };
  summary: string;
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: { category: string; items: string[] }[];
  projects: ProjectItem[];
  certifications: CertificationItem[];
  languages: { name: string; level: string }[];
  awards: AwardItem[];
  publications: PublicationItem[];
  customSections: CustomSection[];
  sectionOrder: string[];                   // for drag-and-drop ordering
};
```

---

## 7. Step-by-Step Setup Guide

### Step 1: Initialize the Project

```bash
# Create Next.js app
npx create-next-app@latest resumeforge --typescript --tailwind --app --src-dir=false --import-alias="@/*"
cd resumeforge

# Install core deps
npm install zustand @tanstack/react-query react-hook-form @hookform/resolvers zod
npm install framer-motion lucide-react clsx tailwind-merge class-variance-authority

# shadcn/ui setup
npx shadcn@latest init
npx shadcn@latest add button input textarea card dialog dropdown-menu form label \
  select tabs toast tooltip popover sheet command separator avatar badge

# Drag & drop
npm install @dnd-kit/core @dnd-kit/sortable @dnd-kit/utilities

# Database (Drizzle + Supabase)
npm install drizzle-orm postgres
npm install -D drizzle-kit

# Auth (Auth.js v5 — beta)
npm install next-auth@beta @auth/drizzle-adapter

# AI SDK (Vercel AI)
npm install ai @ai-sdk/google @ai-sdk/groq

# PDF generation
npm install @react-pdf/renderer pdf-lib
npm install pdfjs-dist mammoth         # for parsing uploads

# DOCX generation
npm install docx

# Utilities
npm install date-fns slugify qrcode bcryptjs
npm install -D @types/qrcode @types/bcryptjs
```

### Step 2: Environment Variables

Create `.env.local`:

```bash
# Database (Supabase)
DATABASE_URL="postgresql://..."
NEXT_PUBLIC_SUPABASE_URL="https://xxx.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="..."

# Auth
AUTH_SECRET="$(openssl rand -base64 32)"
AUTH_GOOGLE_ID=""
AUTH_GOOGLE_SECRET=""
AUTH_GITHUB_ID=""
AUTH_GITHUB_SECRET=""

# AI (free tiers)
GROQ_API_KEY=""                            # console.groq.com
GOOGLE_GENERATIVE_AI_API_KEY=""            # aistudio.google.com

# Storage
UPLOADTHING_TOKEN=""                       # uploadthing.com
# or Cloudinary
CLOUDINARY_CLOUD_NAME=""
CLOUDINARY_API_KEY=""
CLOUDINARY_API_SECRET=""

# Misc
NEXT_PUBLIC_APP_URL="http://localhost:3000"
LANGUAGETOOL_API_URL="https://api.languagetool.org/v2"   # free
```

### Step 3: Setup Supabase

1. Create project at [supabase.com](https://supabase.com) (free)
2. Get connection string from Settings → Database
3. Configure Drizzle:

```typescript
// drizzle.config.ts
import { defineConfig } from 'drizzle-kit';
export default defineConfig({
  schema: './lib/db/schema.ts',
  out: './drizzle',
  dialect: 'postgresql',
  dbCredentials: { url: process.env.DATABASE_URL! },
});
```

4. Run migration:
```bash
npx drizzle-kit generate
npx drizzle-kit migrate
```

### Step 4: Initialize shadcn/ui Theme

Customize `app/globals.css` with multiple color schemes (10+ accent colors users can pick).

### Step 5: Create Zustand Store

```typescript
// stores/resume-store.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ResumeData } from '@/types/resume';

interface ResumeStore {
  data: ResumeData;
  templateId: string;
  themeId: string;
  isDirty: boolean;
  lastSaved: Date | null;
  updateField: <K extends keyof ResumeData>(key: K, value: ResumeData[K]) => void;
  setTemplate: (id: string) => void;
  setTheme: (id: string) => void;
  markSaved: () => void;
  reset: () => void;
}

export const useResumeStore = create<ResumeStore>()(
  persist(
    (set) => ({
      data: defaultResumeData,
      templateId: 'modern-1',
      themeId: 'blue',
      isDirty: false,
      lastSaved: null,
      updateField: (key, value) =>
        set((state) => ({ data: { ...state.data, [key]: value }, isDirty: true })),
      setTemplate: (id) => set({ templateId: id, isDirty: true }),
      setTheme: (id) => set({ themeId: id, isDirty: true }),
      markSaved: () => set({ isDirty: false, lastSaved: new Date() }),
      reset: () => set({ data: defaultResumeData, isDirty: false }),
    }),
    { name: 'resume-draft' }
  )
);
```

---

## 8. Core Features Implementation

### 8.1 Real-time Live Preview

```tsx
// app/editor/[resumeId]/page.tsx
'use client';
import { useResumeStore } from '@/stores/resume-store';
import { EditorPanel } from '@/components/editor/editor-panel';
import { ResumePreview } from '@/components/editor/preview/resume-preview';

export default function EditorPage() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 h-screen">
      <EditorPanel className="overflow-y-auto p-6" />
      <div className="overflow-y-auto bg-zinc-100 p-8">
        <ResumePreview />   {/* Renders selected template with live data */}
      </div>
    </div>
  );
}
```

### 8.2 Auto-Save Hook

```typescript
// hooks/use-autosave.ts
import { useEffect, useRef } from 'react';
import { useDebouncedCallback } from 'use-debounce';
import { useResumeStore } from '@/stores/resume-store';
import { saveResume } from '@/app/actions/resume';

export function useAutoSave(resumeId: string) {
  const { data, templateId, themeId, isDirty, markSaved } = useResumeStore();

  const debouncedSave = useDebouncedCallback(async () => {
    if (!isDirty) return;
    await saveResume({ id: resumeId, data, templateId, themeId });
    markSaved();
  }, 2000);

  useEffect(() => {
    if (isDirty) debouncedSave();
  }, [data, templateId, themeId, isDirty, debouncedSave]);
}
```

### 8.3 Drag-and-Drop Section Reordering

```tsx
// components/editor/section-reorder.tsx
import { DndContext, closestCenter } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, arrayMove } from '@dnd-kit/sortable';
import { useResumeStore } from '@/stores/resume-store';

export function SectionReorder() {
  const { data, updateField } = useResumeStore();
  const order = data.sectionOrder;

  function handleDragEnd(event: any) {
    const { active, over } = event;
    if (active.id !== over.id) {
      const oldIdx = order.indexOf(active.id);
      const newIdx = order.indexOf(over.id);
      updateField('sectionOrder', arrayMove(order, oldIdx, newIdx));
    }
  }

  return (
    <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext items={order} strategy={verticalListSortingStrategy}>
        {order.map((id) => <SortableSection key={id} id={id} />)}
      </SortableContext>
    </DndContext>
  );
}
```

---

## 9. AI Integration (Free APIs)

### 9.1 Setup Groq (FAST + FREE)

```typescript
// lib/ai/groq.ts
import { createGroq } from '@ai-sdk/groq';
export const groq = createGroq({ apiKey: process.env.GROQ_API_KEY });
export const model = groq('llama-3.3-70b-versatile');
```

### 9.2 AI Bullet Point Improver

```typescript
// app/api/ai/improve/route.ts
import { streamText } from 'ai';
import { model } from '@/lib/ai/groq';

const SYSTEM_PROMPT = `You are an expert resume writer. Improve the user's bullet point using the STAR method (Situation, Task, Action, Result). Make it:
- Start with a strong action verb
- Include quantifiable metrics (%, $, time saved)
- Be concise (max 2 lines)
- Use industry keywords for ATS optimization
- Avoid pronouns ("I", "we")
Return ONLY the improved bullet, no explanations.`;

export async function POST(req: Request) {
  const { bullet, jobTitle, industry } = await req.json();
  const result = await streamText({
    model,
    system: SYSTEM_PROMPT,
    prompt: `Job Title: ${jobTitle}\nIndustry: ${industry}\nOriginal: ${bullet}\n\nImproved:`,
  });
  return result.toDataStreamResponse();
}
```

### 9.3 AI Summary Generator

```typescript
// app/api/ai/generate-summary/route.ts
const SUMMARY_PROMPT = `Generate a 3-4 sentence professional summary for a resume based on the candidate's experience. Make it ATS-friendly, keyword-rich, and impactful. Highlight years of experience, top skills, key achievements, and career goals.`;

export async function POST(req: Request) {
  const { experience, skills, targetRole } = await req.json();
  const result = await streamText({
    model,
    system: SUMMARY_PROMPT,
    prompt: `Target Role: ${targetRole}\nSkills: ${skills.join(', ')}\nExperience:\n${JSON.stringify(experience)}\n\nSummary:`,
  });
  return result.toDataStreamResponse();
}
```

### 9.4 Job Description Matcher

```typescript
// lib/ai/job-matcher.ts
import { generateObject } from 'ai';
import { z } from 'zod';
import { model } from './groq';

const MatchSchema = z.object({
  matchScore: z.number().min(0).max(100),
  matchedKeywords: z.array(z.string()),
  missingKeywords: z.array(z.string()),
  suggestions: z.array(z.string()),
  improvedSummary: z.string().optional(),
});

export async function matchJob(resume: ResumeData, jobDescription: string) {
  const { object } = await generateObject({
    model,
    schema: MatchSchema,
    system: 'You are an ATS expert. Compare resume vs job description and provide actionable feedback.',
    prompt: `RESUME:\n${JSON.stringify(resume)}\n\nJOB:\n${jobDescription}\n\nAnalyze and return:\n- Overall match score (0-100)\n- Keywords found in resume\n- Keywords missing\n- 3-5 specific improvement suggestions`,
  });
  return object;
}
```

### 9.5 Interview Question Generator

```typescript
const INTERVIEW_PROMPT = `Based on this resume, generate 10 likely interview questions an interviewer would ask. Include:
- 3 behavioral questions (STAR-based)
- 4 technical questions about specific skills/projects on the CV
- 2 situational questions
- 1 "tell me about yourself" variant
Return as JSON: [{question, category, suggestedAnswer (brief)}]`;
```

---

## 10. PDF Generation Strategy

**Two approaches — use both:**

### 10.1 Client-side with @react-pdf/renderer (RECOMMENDED for templates)

Pros: Perfect ATS compatibility, lightweight, no server cost
Cons: Limited CSS

```tsx
// lib/pdf/templates/modern-1.tsx
import { Document, Page, Text, View, StyleSheet, Font } from '@react-pdf/renderer';

Font.register({
  family: 'Inter',
  src: 'https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMa1ZL7.woff'
});

const styles = StyleSheet.create({
  page: { padding: 40, fontFamily: 'Inter', fontSize: 10 },
  header: { marginBottom: 20 },
  name: { fontSize: 24, fontWeight: 700 },
  section: { marginBottom: 12 },
  sectionTitle: { fontSize: 12, fontWeight: 700, textTransform: 'uppercase', marginBottom: 6, borderBottom: '1pt solid #000' },
});

export const ModernTemplate1 = ({ data }: { data: ResumeData }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.name}>{data.personalInfo.fullName}</Text>
        <Text>{data.personalInfo.title}</Text>
        <Text>{data.personalInfo.email} • {data.personalInfo.phone} • {data.personalInfo.location}</Text>
      </View>
      {/* Render sections in order */}
      {data.sectionOrder.map((sectionKey) => renderSection(sectionKey, data, styles))}
    </Page>
  </Document>
);

// Download trigger
import { PDFDownloadLink } from '@react-pdf/renderer';
<PDFDownloadLink document={<ModernTemplate1 data={data} />} fileName={`${data.personalInfo.fullName}.pdf`}>
  {({ loading }) => loading ? 'Generating...' : 'Download PDF'}
</PDFDownloadLink>
```

### 10.2 Server-side with Puppeteer (for complex layouts)

```typescript
// app/api/pdf/route.ts
import chromium from '@sparticuz/chromium';
import puppeteer from 'puppeteer-core';

export async function POST(req: Request) {
  const { html } = await req.json();
  const browser = await puppeteer.launch({
    args: chromium.args,
    executablePath: await chromium.executablePath(),
    headless: true,
  });
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: 'networkidle0' });
  const pdf = await page.pdf({ format: 'A4', printBackground: true });
  await browser.close();
  return new Response(pdf, { headers: { 'Content-Type': 'application/pdf' } });
}
```

### 10.3 DOCX Generation

```typescript
import { Document, Packer, Paragraph, TextRun, HeadingLevel } from 'docx';

export function generateDocx(data: ResumeData) {
  const doc = new Document({
    sections: [{
      properties: {},
      children: [
        new Paragraph({
          children: [new TextRun({ text: data.personalInfo.fullName, bold: true, size: 36 })],
        }),
        new Paragraph({ text: 'Professional Summary', heading: HeadingLevel.HEADING_2 }),
        new Paragraph(data.summary),
        // ... more sections
      ],
    }],
  });
  return Packer.toBuffer(doc);
}
```

---

## 11. ATS Scoring Algorithm

Real-time scoring on the client side (Web Worker for performance):

### 11.1 Score Components (Weighted)

```typescript
// lib/ats/scorer.ts
type ATSScoreResult = {
  total: number;                    // 0-100
  breakdown: {
    formatting: number;             // 20 points
    keywords: number;               // 25 points
    contentQuality: number;         // 20 points
    sectionCompleteness: number;    // 15 points
    readability: number;            // 10 points
    fileStructure: number;          // 10 points
  };
  issues: ATSIssue[];
  suggestions: string[];
};

export function scoreResume(data: ResumeData, jobDescription?: string): ATSScoreResult {
  let breakdown = {
    formatting: scoreFormatting(data),       // No tables, no images, simple fonts
    keywords: scoreKeywords(data, jobDescription),
    contentQuality: scoreContentQuality(data),  // Action verbs, metrics, length
    sectionCompleteness: scoreSections(data),
    readability: scoreReadability(data),     // Flesch-Kincaid score
    fileStructure: scoreStructure(data),     // Standard section names
  };

  const total = Object.values(breakdown).reduce((a, b) => a + b, 0);
  return { total, breakdown, issues: findIssues(data), suggestions: getSuggestions(data) };
}
```

### 11.2 Formatting Checks

```typescript
function scoreFormatting(data: ResumeData) {
  let score = 20;
  // -3 if photo present (some ATS reject)
  if (data.personalInfo.photo) score -= 3;
  // -2 if name missing
  if (!data.personalInfo.fullName) score -= 2;
  // -5 if no email/phone
  if (!data.personalInfo.email) score -= 5;
  return Math.max(0, score);
}
```

### 11.3 Keyword Density Analyzer

```typescript
import { removeStopwords } from 'stopword';

export function scoreKeywords(data: ResumeData, jd?: string) {
  if (!jd) return 20;   // can't score without JD
  const resumeText = flattenResume(data).toLowerCase();
  const jdKeywords = extractKeywords(jd);
  const matched = jdKeywords.filter(kw => resumeText.includes(kw.toLowerCase()));
  return Math.round((matched.length / jdKeywords.length) * 25);
}

function extractKeywords(text: string): string[] {
  const words = text.toLowerCase().match(/\b[a-z][a-z+#.]*\b/g) || [];
  const noStop = removeStopwords(words);
  const freq: Record<string, number> = {};
  noStop.forEach(w => freq[w] = (freq[w] || 0) + 1);
  return Object.entries(freq)
    .filter(([_, c]) => c >= 2)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 30)
    .map(([w]) => w);
}
```

### 11.4 Action Verb Detector

```typescript
const STRONG_VERBS = ['achieved', 'improved', 'led', 'developed', 'designed', 'implemented', 'launched', 'optimized', 'reduced', 'increased', 'managed', 'created', /* ... 100+ */];

export function scoreContentQuality(data: ResumeData) {
  let score = 0;
  for (const exp of data.experience) {
    for (const bullet of exp.bullets) {
      const firstWord = bullet.trim().split(' ')[0].toLowerCase();
      if (STRONG_VERBS.includes(firstWord)) score += 1;
      // Has metrics?
      if (/\d+%|\$\d+|\d+\+?/.test(bullet)) score += 1;
    }
  }
  return Math.min(20, score);
}
```

### 11.5 Live Score in UI

```tsx
// components/editor/ats-panel/ats-score.tsx
'use client';
import { useATSScore } from '@/hooks/use-ats-score';

export function ATSScorePanel() {
  const { score, isCalculating } = useATSScore();
  const color = score.total >= 80 ? 'green' : score.total >= 60 ? 'yellow' : 'red';

  return (
    <div className="rounded-xl border p-4">
      <div className="text-center">
        <div className={`text-5xl font-bold text-${color}-500`}>{score.total}</div>
        <p className="text-sm text-zinc-500">ATS Score</p>
      </div>
      {/* breakdown bars */}
      {Object.entries(score.breakdown).map(([key, val]) => (
        <ScoreBar key={key} label={key} value={val} max={MAX_SCORES[key]} />
      ))}
      <Issues issues={score.issues} />
    </div>
  );
}
```

---

## 12. Template System Design

### 12.1 Template Registry

```typescript
// lib/templates/registry.ts
export const TEMPLATES = {
  'modern-1':   { name: 'Modern',     category: 'Professional', component: ModernTemplate1, preview: '/templates/modern-1.png', atsRating: 95 },
  'minimal-1':  { name: 'Minimal',    category: 'Simple',       component: MinimalTemplate1, preview: '/templates/minimal-1.png', atsRating: 99 },
  'creative-1': { name: 'Creative',   category: 'Design',       component: CreativeTemplate1, preview: '/templates/creative-1.png', atsRating: 80 },
  'executive':  { name: 'Executive',  category: 'Leadership',   component: ExecutiveTemplate, preview: '/templates/executive.png', atsRating: 95 },
  'technical':  { name: 'Technical',  category: 'Engineering',  component: TechnicalTemplate, preview: '/templates/technical.png', atsRating: 95 },
  // 10+ more...
} as const;
```

### 12.2 Recommended Templates to Build (15 total)

| Category | Templates |
|----------|-----------|
| **Professional** | Modern, Classic, Executive, Corporate |
| **Minimalist** | Clean, Bare, Sleek |
| **Creative** | Designer, Artistic, Bold (only ~80% ATS — warn users) |
| **Technical** | Developer, Engineer, Data Scientist |
| **Academic** | Researcher, CV-style |
| **Entry-level** | Student, Graduate |

### 12.3 Theme Customization

```typescript
// lib/templates/themes.ts
export const THEMES = {
  colors: ['blue', 'green', 'purple', 'red', 'orange', 'teal', 'pink', 'zinc', 'amber'],
  fonts: {
    sans: ['Inter', 'Roboto', 'Open Sans', 'Lato'],
    serif: ['Merriweather', 'Lora', 'PT Serif'],
    mono: ['Fira Code', 'JetBrains Mono'],
  },
  spacing: ['compact', 'normal', 'spacious'],
  fontSize: ['small', 'medium', 'large'],
};
```

---

## 13. Authentication & Security

### 13.1 Auth.js v5 Setup

```typescript
// lib/auth.ts
import NextAuth from 'next-auth';
import Google from 'next-auth/providers/google';
import GitHub from 'next-auth/providers/github';
import Credentials from 'next-auth/providers/credentials';
import { DrizzleAdapter } from '@auth/drizzle-adapter';
import { db } from '@/lib/db/client';

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: DrizzleAdapter(db),
  providers: [
    Google,
    GitHub,
    Credentials({ /* email/password */ }),
  ],
  session: { strategy: 'jwt' },
  pages: { signIn: '/login' },
});
```

### 13.2 Middleware Protection

```typescript
// middleware.ts
import { auth } from '@/lib/auth';

export default auth((req) => {
  const isProtected = req.nextUrl.pathname.startsWith('/dashboard') ||
                      req.nextUrl.pathname.startsWith('/editor');
  if (isProtected && !req.auth) {
    return Response.redirect(new URL('/login', req.url));
  }
});

export const config = { matcher: ['/dashboard/:path*', '/editor/:path*'] };
```

### 13.3 Security Checklist

- ✅ Rate limit AI endpoints (Upstash Redis free tier or in-memory)
- ✅ CSRF protection (Auth.js handles)
- ✅ Input sanitization (Zod)
- ✅ Public CV URL — verify ownership before publishing
- ✅ Password hashing with bcrypt for protected CVs
- ✅ CORS configured on API routes
- ✅ Environment variables never exposed to client
- ✅ Row-Level Security (RLS) in Supabase

---

## 14. Deployment (Free Tier)

### 14.1 Vercel Deployment

```bash
# 1. Push to GitHub
git init && git add . && git commit -m "init"
git remote add origin <repo-url> && git push -u origin main

# 2. Import to Vercel
# - Go to vercel.com → New Project
# - Connect GitHub → import repo
# - Add all env vars from .env.local
# - Deploy

# 3. Domain
# Vercel gives free .vercel.app
# Buy custom domain on Namecheap/Porkbun (~$10/yr) — optional
```

### 14.2 Vercel Free Limits

- 100 GB bandwidth/month
- 100 GB-hours serverless execution
- 1M edge requests
- ⚠️ Server-side PDF (Puppeteer) is heavy — prefer client-side @react-pdf/renderer

### 14.3 Alternative: Cloudflare Pages (unlimited bandwidth!)

```bash
npm install -D @cloudflare/next-on-pages
npx @cloudflare/next-on-pages
# deploy via wrangler
```

---

## 15. SEO & Performance

### 15.1 SEO Checklist

- ✅ Server-rendered marketing pages (RSC)
- ✅ Dynamic metadata per template page
- ✅ Open Graph images (use `next/og` to generate)
- ✅ Sitemap.xml + robots.txt
- ✅ JSON-LD structured data (Organization, FAQPage)
- ✅ Blog with 50+ articles on resume tips (organic traffic!)
- ✅ Template gallery pages (each template = landing page)

### 15.2 Performance Targets

| Metric | Target |
|--------|--------|
| LCP | < 1.5s |
| FID | < 100ms |
| CLS | < 0.1 |
| Lighthouse | 95+ all categories |

### 15.3 Optimizations

- Use `next/image` for all images
- Lazy-load template previews
- Stream AI responses (don't wait for full completion)
- Web Worker for ATS scoring
- Preload fonts via `next/font`
- Bundle analyzer: `npm install -D @next/bundle-analyzer`

---

## 16. Roadmap & Milestones

### 🚀 Phase 1: MVP (Week 1–3)
- [ ] Auth + user dashboard
- [ ] 5 templates
- [ ] Live editor with auto-save
- [ ] PDF export
- [ ] Basic ATS score

### 🚀 Phase 2: AI Power (Week 4–5)
- [ ] Groq integration
- [ ] AI bullet improver
- [ ] AI summary generator
- [ ] Job description matcher

### 🚀 Phase 3: Differentiators (Week 6–8)
- [ ] Public CV URLs + analytics
- [ ] Resume import (PDF/LinkedIn)
- [ ] DOCX export
- [ ] Cover letter builder
- [ ] 10 more templates

### 🚀 Phase 4: Viral Features (Week 9–10)
- [ ] Resume Roast mode 🔥
- [ ] Interview prep generator
- [ ] Skills gap analyzer
- [ ] Browser extension
- [ ] Voice-to-CV

### 🚀 Phase 5: Polish & Launch (Week 11–12)
- [ ] PWA + offline mode
- [ ] Blog content (20 articles)
- [ ] ProductHunt launch
- [ ] Reddit/Twitter marketing
- [ ] User feedback iteration

---

## 17. Free Resources & APIs

### Inspiration / Reference
- [resume.io](https://resume.io) — UX reference
- [reactiveresume.com](https://rxresu.me) — open source (study the code!)
- [enhancv.com](https://enhancv.com) — template ideas
- [openresume.com](https://www.open-resume.com) — open source ATS scorer

### Free Asset Sources
- [Unsplash](https://unsplash.com) — photos
- [Icons8 Lottie](https://icons8.com/animated-icons) — free animations
- [Lucide](https://lucide.dev) — icons
- [Heroicons](https://heroicons.com) — icons
- [Google Fonts](https://fonts.google.com) — typography
- [Tailwind UI Catalyst](https://catalyst.tailwindui.com) — patterns

### Free Tools You'll Need
| Service | Use | Sign Up |
|---------|-----|---------|
| Groq | AI inference | console.groq.com |
| Google AI Studio | Gemini API key | aistudio.google.com |
| Supabase | DB + Auth | supabase.com |
| Vercel | Hosting | vercel.com |
| UploadThing | File uploads | uploadthing.com |
| Resend | Emails | resend.com |
| PostHog | Analytics | posthog.com |
| Sentry | Errors | sentry.io |

### Documentation Bookmarks
- [Next.js Docs](https://nextjs.org/docs)
- [Vercel AI SDK](https://sdk.vercel.ai/docs)
- [shadcn/ui](https://ui.shadcn.com)
- [Drizzle ORM](https://orm.drizzle.team)
- [@react-pdf/renderer](https://react-pdf.org)

---

## 🎯 Pro Tips for Standing Out

1. **Be Opinionated** — Don't show 50 templates that all look the same. Curate 15 stunning ones.
2. **Speed = Magic** — AI should feel instant. Use Groq (it's 10x faster than GPT-4).
3. **Mobile-First** — 60% of people start their CV on phone. Make it work flawlessly.
4. **Onboarding** — Empty state is the enemy. Pre-fill with sample data, let users edit.
5. **Delight Details** — Confetti when ATS score hits 90+. Sounds when saving. Smooth transitions.
6. **Community** — Add public templates submitted by users (with credit).
7. **SEO Long-tail** — Create pages like `/templates/software-engineer-resume`, `/templates/nurse-resume-ats`. Each ranks for specific queries.
8. **Viral Loops** — Footer of every public CV: "Made with ResumeForge — Build yours free →"
9. **Open Source the Core** — Release the ATS scorer as a separate npm package. Free marketing.
10. **Launch Strategy** — ProductHunt + Reddit (r/resumes, r/cscareerquestions, r/forhire) + Hacker News (Show HN)

---

## 🛠 Quick Start Commands

```bash
# Clone & install
git clone <your-repo> resumeforge
cd resumeforge
npm install

# Dev mode
npm run dev

# Database
npx drizzle-kit generate
npx drizzle-kit push

# Build
npm run build
npm start

# Deploy
vercel --prod
```

---

## 🎉 Final Notes

ResumeForge එක build කරන්න ඕන mindset එක:
- **User pain point එක තේරුම් ගන්න** — මිනිස්සු $30/month pay කරන්නේ frustration එක නිසා
- **Free + Better** = Viral
- **Ship fast, iterate faster** — Phase 1 එක 3 weeks ඇතුළත launch කරන්න
- **Feedback loop** — Discord/Twitter වල community එකක් හදන්න

ඔයාට අවශ්‍ය හැම tool එකම මේ guide එකේ තියෙනවා, හැම එකම free. දැන් build කරන්න! 💪

**Made with ❤️ for builders who hate paywalls.**
