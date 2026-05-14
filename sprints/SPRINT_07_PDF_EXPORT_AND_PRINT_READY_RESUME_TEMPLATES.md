# Sprint 07 - PDF Export and Print Ready Resume Templates

> Project: ResumeForge - Next-Gen ATS-Friendly CV Generator Platform  
> Stack: Next.js 15, TypeScript, Tailwind CSS, shadcn/ui, Supabase/Postgres, Drizzle ORM, Auth.js, Zustand, Groq/Gemini AI, @react-pdf/renderer, docx  
> Working style: Agile sprint plan with implementation tasks, logic notes, acceptance criteria, and QA checks.


## Sprint Goal
Implement high-quality ATS-readable PDF export using @react-pdf/renderer and prepare print-safe resume layouts.

## Expected Outcome
User can download a clean PDF version of their resume from the editor.

## User Stories

- As a user, I want to export my CV as PDF so that I can apply for jobs.
- As a user, I want the PDF to be ATS-friendly so that job portals can read it.
- As a user, I want file names to be professional and easy to identify.


## Implementation Tasks / Tickets

### RF-042: Install and configure @react-pdf/renderer
Confirm it works in your Next.js environment.

### RF-043: Create PDF template components
Create PDF equivalents for the first templates. Start with Minimal ATS and Modern Professional.

### RF-044: Create PDFDownloadButton
Use `PDFDownloadLink` or a controlled blob generation flow.

### RF-045: Create section render helpers
Build helpers to render experience, education, projects, skills, certifications, languages.

### RF-046: Add PDF file naming
Format: `Full_Name_Target_Title_Resume.pdf`.

### RF-047: Add PDF export checks
Before export, warn user if name/email/experience are missing.

### RF-048: Optional server-side PDF route
Add Puppeteer route only if complex HTML PDF is needed. Keep this optional because it is heavier on free hosting.


## Implementation Logic Notes

- PDF template components do not support all normal CSS. Use react-pdf styles only.
- Keep PDF text selectable. Avoid screenshot-based PDF.
- Keep ATS templates simple: text, headings, clean spacing.
- Photo should be optional and discouraged for ATS mode.
- Use A4 page size.


## Suggested Files / Folders

```text
lib/pdf/templates/minimal-ats-pdf.tsx
lib/pdf/templates/modern-professional-pdf.tsx
lib/pdf/render-section.tsx
components/editor/export/pdf-download-button.tsx
components/editor/export/export-check-dialog.tsx
app/api/pdf/route.ts  # optional only
```


## QA Checklist

- [ ] PDF downloads successfully.
- [ ] PDF text is selectable.
- [ ] PDF does not cut off sections badly.
- [ ] Empty sections are skipped.
- [ ] File name is professional.
- [ ] Export warning appears for missing required data.


## Sprint Deliverables

- PDF export working.
- 2 PDF templates completed.
- Export readiness checks completed.


## Git Commit Examples
```bash
git add .
git commit -m "sprint 07: pdf export and print ready resume templates"
```
