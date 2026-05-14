# Sprint 08 - ATS Scoring Engine

> Project: ResumeForge - Next-Gen ATS-Friendly CV Generator Platform  
> Stack: Next.js 15, TypeScript, Tailwind CSS, shadcn/ui, Supabase/Postgres, Drizzle ORM, Auth.js, Zustand, Groq/Gemini AI, @react-pdf/renderer, docx  
> Working style: Agile sprint plan with implementation tasks, logic notes, acceptance criteria, and QA checks.


## Sprint Goal
Create the client-side ATS scoring system with breakdown, issues, suggestions, action verb checks, keyword matching, and section completeness checks.

## Expected Outcome
User receives a real-time ATS score from 0-100 with clear suggestions to improve the resume.

## User Stories

- As a user, I want to know my ATS score so that I can improve before applying.
- As a user, I want clear suggestions so that I understand what to fix.
- As a user, I want keyword feedback when I paste a job description.


## Implementation Tasks / Tickets

### RF-049: Create ATS types
Create `types/ats.ts` with ATSScoreResult, ATSIssue, ATSCategory.

### RF-050: Build flattenResume utility
Convert all resume sections into clean plain text.

### RF-051: Build scoring functions
- Formatting: 20 points
- Keywords: 25 points
- Content quality: 20 points
- Section completeness: 15 points
- Readability: 10 points
- File structure: 10 points

### RF-052: Build action verb detector
Check experience and project bullet first words against strong verb list.

### RF-053: Build metrics detector
Detect numbers, percentages, currency, time saved, performance improvements.

### RF-054: Build keyword extractor
Extract important repeated keywords from job description and compare to resume text.

### RF-055: Build useATSScore hook
Recalculate score when resume data or job description changes. Debounce for performance.

### RF-056: Build ATS panel UI
Show score circle, breakdown bars, issues, suggestions, and missing keywords.


## Implementation Logic Notes

- ATS score is a helpful estimate, not a guarantee. Show friendly wording.
- Scoring should run without AI first.
- Use Web Worker later if performance becomes slow.
- Do not punish entry-level users too heavily for fewer experiences.
- Missing email/phone should reduce score significantly.


## Suggested Files / Folders

```text
types/ats.ts
lib/ats/scorer.ts
lib/ats/keywords.ts
lib/ats/analyzer.ts
lib/ats/action-verbs.ts
hooks/use-ats-score.ts
components/editor/ats-panel/ats-score-panel.tsx
components/editor/ats-panel/score-bar.tsx
components/editor/ats-panel/issues-list.tsx
```


## QA Checklist

- [ ] Score updates after editing.
- [ ] Missing required fields create issues.
- [ ] Strong action verbs improve content score.
- [ ] Metrics improve content score.
- [ ] Pasted job description changes keyword score.
- [ ] Suggestions are understandable.


## Sprint Deliverables

- ATS scoring engine completed.
- ATS panel completed.
- Keyword comparison foundation completed.


## Git Commit Examples
```bash
git add .
git commit -m "sprint 08: ats scoring engine"
```
