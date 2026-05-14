# Sprint 05 - Live Preview Templates and Themes

> Project: ResumeForge - Next-Gen ATS-Friendly CV Generator Platform  
> Stack: Next.js 15, TypeScript, Tailwind CSS, shadcn/ui, Supabase/Postgres, Drizzle ORM, Auth.js, Zustand, Groq/Gemini AI, @react-pdf/renderer, docx  
> Working style: Agile sprint plan with implementation tasks, logic notes, acceptance criteria, and QA checks.


## Sprint Goal
Create the live CV preview engine, template registry, first ATS-friendly templates, and theme customization.

## Expected Outcome
User sees a real CV preview that updates immediately while typing and can switch template/theme.

## User Stories

- As a user, I want to see my CV preview while editing so that I know how it will look.
- As a user, I want to choose templates so that my CV matches my target job.
- As a user, I want color/font/spacing options so that I can personalize the CV.


## Implementation Tasks / Tickets

### RF-028: Create template registry
Create `lib/templates/registry.ts` with template metadata: id, name, category, component, preview image, ATS rating.

### RF-029: Create theme system
Create `lib/templates/themes.ts` with color, font, spacing, and font size options.

### RF-030: Build ResumePreview component
Read data, templateId, and themeId from store. Render selected template component.

### RF-031: Build first 5 templates
- Modern Professional
- Minimal ATS
- Technical Developer
- Executive Classic
- Student Graduate

### RF-032: Add template chooser panel
Allow user to change template inside editor.

### RF-033: Add theme controls
Allow user to change accent color, font family, spacing, and size.

### RF-034: Add empty-state sample hints
If a section is empty, show muted placeholder in editor only, not in final PDF.


## Implementation Logic Notes

- Templates should receive props: `{ data, theme }`.
- Avoid complex tables and graphics in ATS-friendly templates.
- Preview can be HTML/CSS now. PDF rendering will be handled separately later.
- Keep template components pure. They should not fetch data.
- Render sections using `data.sectionOrder`.


## Suggested Files / Folders

```text
components/editor/preview/resume-preview.tsx
components/templates/modern-professional.tsx
components/templates/minimal-ats.tsx
components/templates/technical-developer.tsx
components/templates/executive-classic.tsx
components/templates/student-graduate.tsx
components/editor/template-switcher.tsx
components/editor/theme-controls.tsx
lib/templates/registry.ts
lib/templates/themes.ts
```


## QA Checklist

- [ ] Preview updates when user types.
- [ ] Section order affects preview order.
- [ ] Template switching works without data loss.
- [ ] Theme changes update preview.
- [ ] Templates remain readable on mobile preview.


## Sprint Deliverables

- Live preview complete.
- 5 useful templates complete.
- Template/theme switching available.


## Git Commit Examples
```bash
git add .
git commit -m "sprint 05: live preview templates and themes"
```
