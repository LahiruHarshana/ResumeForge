# Sprint 01 - Foundation and Project Setup

> Project: ResumeForge - Next-Gen ATS-Friendly CV Generator Platform  
> Stack: Next.js 15, TypeScript, Tailwind CSS, shadcn/ui, Supabase/Postgres, Drizzle ORM, Auth.js, Zustand, Groq/Gemini AI, @react-pdf/renderer, docx  
> Working style: Agile sprint plan with implementation tasks, logic notes, acceptance criteria, and QA checks.


## Sprint Goal
Create the clean technical base of ResumeForge. The aim is to prepare the Next.js app, styling system, reusable UI components, folder structure, and environment configuration before building business features.

## Expected Outcome
A running Next.js 15 TypeScript project with Tailwind CSS, shadcn/ui, base layout, marketing placeholder page, app shell, and clean folder structure.

## User Stories

- As a visitor, I want to see a clean landing page so that I understand the product.
- As a developer, I want a predictable folder structure so that future features are easy to add.
- As a developer, I want reusable UI components so that the interface stays consistent.


## Implementation Tasks / Tickets

### RF-001: Initialize Next.js app
- Create project using `npx create-next-app@latest resumeforge --typescript --tailwind --app --src-dir=false --import-alias="@/*"`.
- Confirm `app/page.tsx`, `app/layout.tsx`, and `app/globals.css` work.
- Start app with `npm run dev`.

### RF-002: Install core dependencies
Install: Zustand, TanStack Query, React Hook Form, Zod, Framer Motion, Lucide React, clsx, tailwind-merge, class-variance-authority, dnd-kit, Drizzle, Postgres, Auth.js, AI SDK, react-pdf, docx, pdfjs-dist, mammoth, date-fns, qrcode, slugify.

### RF-003: Setup shadcn/ui
- Run `npx shadcn@latest init`.
- Add components: button, input, textarea, card, dialog, dropdown-menu, form, label, select, tabs, toast/sonner, tooltip, popover, sheet, command, separator, avatar, badge.

### RF-004: Create base folders
Create folders exactly: `components/ui`, `components/editor`, `components/templates`, `lib/db`, `lib/ai`, `lib/ats`, `lib/pdf`, `lib/parsers`, `stores`, `hooks`, `types`, `public/templates`.

### RF-005: Create environment template
Create `.env.example` with all required variables but no real secrets.

### RF-006: Create first app shell
Create marketing home page with hero, features preview, CTA buttons, and footer.


## Implementation Logic Notes

- Keep Server Components by default. Add `'use client'` only for interactive components.
- Do not connect DB yet. This sprint is only foundation.
- UI should already look like a real SaaS product: clean spacing, cards, buttons, responsive layout.
- Use `cn()` utility for class merging.
- Use a single `siteConfig` object for product name, description, links, and navigation items.


## Suggested Files / Folders

```text
app/
  layout.tsx
  page.tsx
  globals.css
components/
  ui/
  marketing/
  shared/
lib/
  utils.ts
  constants.ts
  site-config.ts
.env.example
```


## QA Checklist

- [ ] `npm run dev` starts without error.
- [ ] Landing page works on mobile and desktop.
- [ ] Components import using `@/` alias.
- [ ] No secret keys are committed.
- [ ] Folder structure matches the guide.


## Sprint Deliverables

- Next.js app initialized.
- shadcn/ui installed.
- Base landing page completed.
- Project folder structure ready for all future sprints.


## Git Commit Examples
```bash
git add .
git commit -m "sprint 01: foundation and project setup"
```
