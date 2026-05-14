# Sprint 03 - Dashboard and Resume CRUD

> Project: ResumeForge - Next-Gen ATS-Friendly CV Generator Platform  
> Stack: Next.js 15, TypeScript, Tailwind CSS, shadcn/ui, Supabase/Postgres, Drizzle ORM, Auth.js, Zustand, Groq/Gemini AI, @react-pdf/renderer, docx  
> Working style: Agile sprint plan with implementation tasks, logic notes, acceptance criteria, and QA checks.


## Sprint Goal
Build the resume management flow: list resumes, create new resume, open editor, rename, duplicate, and delete.

## Expected Outcome
Authenticated user has a dashboard where they can manage resume records connected to their account.

## User Stories

- As a user, I want to create a new CV so that I can start building my resume.
- As a user, I want to see all my saved CVs so that I can continue editing.
- As a user, I want to delete or duplicate CVs so that I can manage versions for different jobs.


## Implementation Tasks / Tickets

### RF-015: Define TypeScript resume types
Create `types/resume.ts` with ResumeData, ExperienceItem, EducationItem, ProjectItem, CertificationItem, CustomSection.

### RF-016: Create default resume data
Create `lib/defaults/resume-data.ts`. Include empty personal info, summary, experience, education, skills, projects, certifications, languages, awards, publications, customSections, and sectionOrder.

### RF-017: Create server actions for resumes
Create actions: `createResume`, `getUserResumes`, `getResumeById`, `updateResumeMeta`, `duplicateResume`, `deleteResume`.

### RF-018: Build dashboard resume list
- Display resume cards.
- Show title, template, updated date, ATS score if available.
- Add empty state if user has no resumes.

### RF-019: Build create resume flow
- Add button: New Resume.
- Open template/title modal.
- Create database row with default data.
- Redirect to `/editor/[resumeId]`.

### RF-020: Add dashboard actions
- Rename resume.
- Duplicate resume.
- Delete resume with confirmation dialog.


## Implementation Logic Notes

- Do all mutations using Server Actions where possible.
- Always check user ownership before reading/updating/deleting a resume.
- Store main CV content in `resumes.data` as JSONB.
- Keep `resumeVersions` for later; no full version UI yet.
- Use optimistic UI only after basic actions are stable.


## Suggested Files / Folders

```text
types/resume.ts
lib/defaults/resume-data.ts
app/actions/resume.ts
app/dashboard/page.tsx
components/dashboard/resume-card.tsx
components/dashboard/create-resume-dialog.tsx
components/dashboard/delete-resume-dialog.tsx
```


## QA Checklist

- [ ] New user sees empty state.
- [ ] User can create first resume.
- [ ] Resume opens correct editor URL.
- [ ] User cannot access another user's resume by URL.
- [ ] Delete action removes only selected resume.


## Sprint Deliverables

- Dashboard CRUD complete.
- Resume records connected to authenticated user.
- Editor route receives valid resume ID.


## Git Commit Examples
```bash
git add .
git commit -m "sprint 03: dashboard and resume crud"
```
