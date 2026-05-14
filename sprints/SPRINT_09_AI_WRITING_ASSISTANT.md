# Sprint 09 - AI Writing Assistant

> Project: ResumeForge - Next-Gen ATS-Friendly CV Generator Platform  
> Stack: Next.js 15, TypeScript, Tailwind CSS, shadcn/ui, Supabase/Postgres, Drizzle ORM, Auth.js, Zustand, Groq/Gemini AI, @react-pdf/renderer, docx  
> Working style: Agile sprint plan with implementation tasks, logic notes, acceptance criteria, and QA checks.


## Sprint Goal
Add AI features using free APIs for bullet improvement, summary generation, cover letter drafting, and interview questions.

## Expected Outcome
User can use AI to improve weak content and generate tailored professional resume text.

## User Stories

- As a user, I want AI to improve my bullet points so that my CV sounds professional.
- As a user, I want AI to generate a summary so that I can start quickly.
- As a user, I want AI interview questions based on my CV so that I can prepare.


## Implementation Tasks / Tickets

### RF-057: Configure Groq/Gemini providers
Create `lib/ai/groq.ts`, `lib/ai/gemini.ts`, and `lib/ai/prompts.ts`.

### RF-058: Create rate limit helper
Protect AI endpoints from abuse. Simple in-memory limit is okay for local MVP; Upstash can be added later.

### RF-059: Build AI improve bullet endpoint
Endpoint accepts bullet, jobTitle, industry, and returns improved bullet using STAR/CAR style.

### RF-060: Build AI summary endpoint
Endpoint accepts resume data, skills, target role, and returns 3-4 sentence summary.

### RF-061: Build cover letter generator endpoint
Endpoint accepts resume data and job description. Return structured cover letter draft.

### RF-062: Build interview question generator
Endpoint creates behavioral, technical, situational, and self-introduction questions.

### RF-063: Build AI Assistant UI
Add buttons: Improve bullet, Generate summary, Generate cover letter, Generate interview questions.

### RF-064: Add confirmation before replacing text
Never overwrite user text without preview/confirm.


## Implementation Logic Notes

- Centralize prompts in `lib/ai/prompts.ts`.
- Stream responses where possible for better UX.
- Validate AI endpoint input with Zod.
- Store API keys only in `.env.local`.
- Give AI clear output format instructions.
- AI can suggest metrics, but do not invent fake achievements as facts. Ask user to confirm numbers.


## Suggested Files / Folders

```text
lib/ai/groq.ts
lib/ai/gemini.ts
lib/ai/prompts.ts
lib/ai/rate-limit.ts
app/api/ai/improve/route.ts
app/api/ai/generate-summary/route.ts
app/api/ai/cover-letter/route.ts
app/api/ai/interview-questions/route.ts
components/editor/ai-assistant/ai-panel.tsx
components/editor/ai-assistant/ai-suggestion-card.tsx
```


## QA Checklist

- [ ] AI endpoints reject invalid input.
- [ ] API keys are not exposed to client.
- [ ] Improve bullet returns one clear bullet.
- [ ] Summary generation fits resume context.
- [ ] User can accept/reject AI suggestion.
- [ ] AI failure shows friendly error.


## Sprint Deliverables

- AI writing assistant completed.
- Summary, bullet improvement, cover letter, and interview Q&A features available.


## Git Commit Examples
```bash
git add .
git commit -m "sprint 09: ai writing assistant"
```
