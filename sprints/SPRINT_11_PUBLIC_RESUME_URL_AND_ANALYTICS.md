# Sprint 11 - Public Resume URL and Analytics

> Project: ResumeForge - Next-Gen ATS-Friendly CV Generator Platform  
> Stack: Next.js 15, TypeScript, Tailwind CSS, shadcn/ui, Supabase/Postgres, Drizzle ORM, Auth.js, Zustand, Groq/Gemini AI, @react-pdf/renderer, docx  
> Working style: Agile sprint plan with implementation tasks, logic notes, acceptance criteria, and QA checks.


## Sprint Goal
Create public shareable resume pages with custom slugs, privacy controls, QR code, and basic analytics.

## Expected Outcome
User can publish a resume as a public URL and track basic views.

## User Stories

- As a user, I want a public CV URL so that I can share my resume easily.
- As a user, I want password protection so that I can control privacy.
- As a user, I want view analytics so that I know whether people opened my CV.


## Implementation Tasks / Tickets

### RF-072: Add public settings UI
Allow user to enable/disable public resume, set slug, optional password.

### RF-073: Build public route
Create `app/u/[username]/page.tsx` or `app/r/[slug]/page.tsx` to render public resume.

### RF-074: Add ownership checks for publishing
Only resume owner can change public settings.

### RF-075: Add password protection
Hash password with bcryptjs and verify before showing protected CV.

### RF-076: Add analytics event creation
When public page is viewed, create resumeAnalytics record with visitorId, country if available, referrer, userAgent.

### RF-077: Build analytics dashboard
Show total views, recent views, referrers, simple chart/table.

### RF-078: Add QR code generation
Generate QR code for public URL using `qrcode` package.

### RF-079: Add viral footer
Public page footer: “Made with ResumeForge - Build yours free”.


## Implementation Logic Notes

- Do not show private editor controls on public page.
- Public page should be fast and SEO-friendly when not password protected.
- Avoid collecting sensitive analytics. Keep it simple.
- Slug must be unique and sanitized.
- Password hash should never be returned to client.


## Suggested Files / Folders

```text
app/r/[slug]/page.tsx
app/r/[slug]/password-form.tsx
components/editor/share/public-settings-dialog.tsx
components/editor/share/qr-code-card.tsx
app/actions/public-resume.ts
app/dashboard/analytics/page.tsx
components/analytics/resume-views-table.tsx
components/analytics/views-summary-card.tsx
```


## QA Checklist

- [ ] User can publish and unpublish resume.
- [ ] Public URL opens without login.
- [ ] Private unpublished resume returns 404.
- [ ] Password-protected resume requires correct password.
- [ ] View count increases on public page view.
- [ ] QR code points to correct URL.


## Sprint Deliverables

- Public resume sharing completed.
- Analytics foundation completed.
- QR code sharing completed.


## Git Commit Examples
```bash
git add .
git commit -m "sprint 11: public resume url and analytics"
```
