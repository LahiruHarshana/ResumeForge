# Sprint 12 - Import Polish QA Deployment and Launch

> Project: ResumeForge - Next-Gen ATS-Friendly CV Generator Platform  
> Stack: Next.js 15, TypeScript, Tailwind CSS, shadcn/ui, Supabase/Postgres, Drizzle ORM, Auth.js, Zustand, Groq/Gemini AI, @react-pdf/renderer, docx  
> Working style: Agile sprint plan with implementation tasks, logic notes, acceptance criteria, and QA checks.


## Sprint Goal
Finish production readiness: resume PDF/DOCX import basics, UI polish, accessibility, testing, deployment, SEO, monitoring, and launch checklist.

## Expected Outcome
ResumeForge is ready to deploy and demo as a real portfolio/startup-quality application.

## User Stories

- As a user, I want to import an existing CV so that I do not start from zero.
- As a user, I want the app to feel polished and reliable.
- As a developer, I want the app deployed with monitoring so that issues can be fixed quickly.


## Implementation Tasks / Tickets

### RF-080: Add upload component
Use react-dropzone for PDF/DOCX uploads. Limit file size and file types.

### RF-081: Add basic PDF parser
Use `pdfjs-dist` or `pdf-parse` to extract text. Convert extracted text into draft sections where possible.

### RF-082: Add DOCX parser
Use `mammoth` to extract text from DOCX.

### RF-083: Add import review screen
Show extracted data and allow user to confirm before applying.

### RF-084: Add accessibility pass
Check keyboard navigation, labels, contrast, focus states, and screen reader basics.

### RF-085: Add loading and error states
Every async action should have loading, success, and error feedback.

### RF-086: Add SEO pages
Create template gallery, features page, FAQ page, and metadata.

### RF-087: Add monitoring
Add Sentry for errors and PostHog or simple analytics for product events.

### RF-088: Add deployment
Deploy to Vercel. Add environment variables. Run production build.

### RF-089: Final QA regression
Test whole app from signup to export and public sharing.


## Implementation Logic Notes

- Import does not need perfect parsing in first version. It should provide a useful draft.
- Always ask user to review imported data before saving.
- Production build must pass before launch.
- Keep launch version stable. Do not add new risky features in the final sprint.
- Add a simple feedback link/email in the app.


## Suggested Files / Folders

```text
components/editor/import/resume-import-dialog.tsx
lib/parsers/pdf-parser.ts
lib/parsers/docx-parser.ts
lib/parsers/section-detector.ts
app/(marketing)/features/page.tsx
app/(marketing)/templates/page.tsx
app/(marketing)/faq/page.tsx
sentry.client.config.ts
sentry.server.config.ts
```


## QA Checklist

- [ ] Production build succeeds.
- [ ] New user can complete full flow: signup -> create resume -> edit -> save -> ATS score -> export PDF.
- [ ] Public URL flow works.
- [ ] Import flow does not overwrite data without confirmation.
- [ ] Mobile editor is usable.
- [ ] No secrets are exposed.
- [ ] 404/error pages exist.


## Sprint Deliverables

- Deployment completed.
- Import foundation completed.
- Final QA checklist completed.
- Launch-ready ResumeForge app.


## Git Commit Examples
```bash
git add .
git commit -m "sprint 12: import polish qa deployment and launch"
```
