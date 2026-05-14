# ResumeForge - Sprint Wise Implementation Roadmap

> Project: ResumeForge - Next-Gen ATS-Friendly CV Generator Platform  
> Stack: Next.js 15, TypeScript, Tailwind CSS, shadcn/ui, Supabase/Postgres, Drizzle ORM, Auth.js, Zustand, Groq/Gemini AI, @react-pdf/renderer, docx  
> Working style: Agile sprint plan with implementation tasks, logic notes, acceptance criteria, and QA checks.


## Product Goal
Build a free ATS-friendly CV generator where users can create, edit, preview, score, export, and share resumes. The platform should include authentication, dashboard, live CV editor, templates, auto-save, PDF/DOCX export, AI writing help, ATS scoring, job description matching, public CV URLs, analytics, import features, and launch-ready polish.

## Sprint Structure
Each sprint is written as a separate `.md` file. Follow them in order. Do not jump to AI or advanced features before the base editor, database, authentication, and saving logic are stable.

| Sprint | Main Goal | Output |
|---|---|---|
| Sprint 01 | Project setup, architecture, design foundation | Working Next.js app with UI base |
| Sprint 02 | Database, auth, protected routes | Users can sign up/login and access dashboard |
| Sprint 03 | Resume data model, dashboard, create resume | User can create/open/delete resume records |
| Sprint 04 | Core editor forms and Zustand state | User can edit CV data in structured sections |
| Sprint 05 | Live preview, templates, themes | CV preview updates in real time |
| Sprint 06 | Auto-save, validation, version history base | Editor saves safely with validation |
| Sprint 07 | PDF export and print-ready templates | User can download ATS-readable PDF |
| Sprint 08 | ATS scoring engine | User sees live ATS score and suggestions |
| Sprint 09 | AI writing assistant | AI improves bullets, summary, cover letter draft |
| Sprint 10 | Job description matcher and DOCX/JSON export | User can compare CV to job post and export formats |
| Sprint 11 | Public resume URL and analytics | User can publish shareable CV page |
| Sprint 12 | Import, polish, QA, deployment, launch | Production-ready app |

## Definition of Done for Every Sprint
- Feature works locally without console errors.
- TypeScript has no major type errors.
- UI is responsive for mobile, tablet, and desktop.
- Basic unhappy paths are handled with useful messages.
- Environment variables are documented.
- Code is committed with a clear message.
- QA checklist is completed before moving to the next sprint.

## Recommended Branch Naming
- `sprint-01-foundation`
- `sprint-02-auth-db`
- `sprint-03-dashboard-resumes`
- Continue same pattern.

## Recommended Daily Flow
1. Pull latest code.
2. Check sprint file and pick one ticket.
3. Implement only that ticket.
4. Run app and test manually.
5. Fix TypeScript/lint issues.
6. Commit.
7. Move to next ticket.

## Important Build Rule
Keep the project simple first. A clean working MVP is better than many unfinished advanced features.
