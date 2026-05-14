# Sprint 06 - Auto Save Validation and Version Base

> Project: ResumeForge - Next-Gen ATS-Friendly CV Generator Platform  
> Stack: Next.js 15, TypeScript, Tailwind CSS, shadcn/ui, Supabase/Postgres, Drizzle ORM, Auth.js, Zustand, Groq/Gemini AI, @react-pdf/renderer, docx  
> Working style: Agile sprint plan with implementation tasks, logic notes, acceptance criteria, and QA checks.


## Sprint Goal
Make the editor safe and reliable by adding auto-save, manual save, validation, status indicators, and first version history support.

## Expected Outcome
User changes are saved automatically and safely, with clear saving status and basic version snapshots.

## User Stories

- As a user, I want my changes saved automatically so that I do not lose work.
- As a user, I want to know when the CV is saved so that I feel confident.
- As a user, I want versions so that I can restore or compare later.


## Implementation Tasks / Tickets

### RF-035: Create saveResume server action
Update resume data, templateId, themeId, updatedAt, and atsScore if available.

### RF-036: Create useAutoSave hook
Debounce save after 2-3 seconds of no typing. Save only when `isDirty` is true.

### RF-037: Add save status UI
Show: Saving..., Saved just now, Unsaved changes, Save failed.

### RF-038: Add manual Save button
Manual save should cancel debounce and save immediately.

### RF-039: Add validation layer
Create Zod schemas for personal info, experience, education, projects, and skills.

### RF-040: Add version snapshot logic
Create a version when user manually saves or every important milestone. Store data in `resumeVersions`.

### RF-041: Add error handling
If save fails, keep dirty state and show retry button.


## Implementation Logic Notes

- Auto-save should never create too many DB writes. Use debounce.
- Do not save invalid empty structures that break preview.
- Save should be ownership-protected on server.
- Use `updatedAt` for dashboard sorting.
- Version history UI can be simple in this sprint: list latest 5 versions.


## Suggested Files / Folders

```text
hooks/use-autosave.ts
app/actions/resume.ts
lib/validation/resume-schema.ts
components/editor/save-status.tsx
components/editor/version-history-panel.tsx
```


## QA Checklist

- [ ] Auto-save runs after editing.
- [ ] Manual save works.
- [ ] Save status is accurate.
- [ ] Save failure does not lose local changes.
- [ ] Dashboard updated date changes after save.
- [ ] Version record is created on manual save.


## Sprint Deliverables

- Reliable save system completed.
- Validation foundation completed.
- Basic version snapshots stored.


## Git Commit Examples
```bash
git add .
git commit -m "sprint 06: auto save validation and version base"
```
