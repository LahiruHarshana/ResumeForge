# Sprint 10 - Job Matcher DOCX JSON and Import Export

> Project: ResumeForge - Next-Gen ATS-Friendly CV Generator Platform  
> Stack: Next.js 15, TypeScript, Tailwind CSS, shadcn/ui, Supabase/Postgres, Drizzle ORM, Auth.js, Zustand, Groq/Gemini AI, @react-pdf/renderer, docx  
> Working style: Agile sprint plan with implementation tasks, logic notes, acceptance criteria, and QA checks.


## Sprint Goal
Add job description matching and multiple export/import formats so users can tailor resumes to specific jobs and keep data portable.

## Expected Outcome
User can paste a job description, see match analysis, export DOCX/JSON/plain text, and import JSON back.

## User Stories

- As a user, I want to compare my CV with a job post so that I know what skills are missing.
- As a user, I want DOCX export so that I can edit my CV in Word.
- As a user, I want JSON export/import so that my data is portable.


## Implementation Tasks / Tickets
,
### RF-065: Build job match server action/table usage
Save job description, match score, missing keywords, suggestions in `jobMatches`.

### RF-066: Build AI job matcher endpoint
Use structured output: matchScore, matchedKeywords, missingKeywords, suggestions, improvedSummary.

### RF-067: Build job matcher UI
Textarea for job description, analyze button, result panel, missing keyword chips, improvement suggestions.

### RF-068: Build DOCX generator
Use `docx` npm package. Generate clean Word document from ResumeData.

### RF-069: Build JSON export
Download exact ResumeData as `.json` with metadata.

### RF-070: Build JSON import
Upload JSON, validate schema, preview before replacing current resume.

### RF-071: Build plain text export
Create ATS/plain online form friendly text version.

## Implementation Logic Notes

- Job matcher should combine rule-based keyword analysis and AI suggestions.
- Save previous job matches so user can compare multiple target jobs.
- DOCX does not need advanced design at first. Correct content is more important.
- JSON import must validate before changing current resume.
- Add backup version before import replaces current data.


## Suggested Files / Folders

```text
app/api/ai/job-match/route.ts
components/editor/job-matcher/job-matcher-panel.tsx
components/editor/job-matcher/match-result.tsx
lib/export/docx-generator.ts
lib/export/json-export.ts
lib/export/plain-text.ts
components/editor/export/export-menu.tsx
components/editor/import/json-import-dialog.tsx
```


## QA Checklist

- [ ] Job matcher returns score and missing keywords.
- [ ] Job matches are saved in database.
- [ ] DOCX opens in Microsoft Word/Google Docs.
- [ ] JSON export downloads valid data.
- [ ] Invalid JSON import is rejected safely.
- [ ] Plain text export contains all main sections.


## Sprint Deliverables

- Job matching completed.
- DOCX/JSON/plain text export completed.
- JSON import completed.


## Git Commit Examples
```bash
git add .
git commit -m "sprint 10: job matcher docx json and import export"
```
