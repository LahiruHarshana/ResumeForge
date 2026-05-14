# Sprint 02 - Database Authentication and Protected App

> Project: ResumeForge - Next-Gen ATS-Friendly CV Generator Platform  
> Stack: Next.js 15, TypeScript, Tailwind CSS, shadcn/ui, Supabase/Postgres, Drizzle ORM, Auth.js, Zustand, Groq/Gemini AI, @react-pdf/renderer, docx  
> Working style: Agile sprint plan with implementation tasks, logic notes, acceptance criteria, and QA checks.


## Sprint Goal
Add database connection, schema foundation, authentication, session handling, and protected dashboard/editor routes.

## Expected Outcome
Users can sign up or log in, protected pages redirect unauthenticated users, and the database schema is ready for resumes and related data.

## User Stories

- As a user, I want to create an account so that my resumes are saved.
- As a user, I want protected dashboard access so that only I can see my CVs.
- As a developer, I want the database schema ready so that resume records can be stored safely.


## Implementation Tasks / Tickets

### RF-007: Create Supabase project and database URL
- Create free Supabase project.
- Copy connection string to `.env.local`.
- Add `DATABASE_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

### RF-008: Configure Drizzle
- Create `drizzle.config.ts`.
- Create `lib/db/client.ts` using `postgres` and `drizzle`.
- Create initial schema in `lib/db/schema.ts`.

### RF-009: Add tables
Create tables: users, resumes, resumeVersions, coverLetters, resumeAnalytics, jobMatches.

### RF-010: Run migrations
```bash
npx drizzle-kit generate
npx drizzle-kit migrate
```

### RF-011: Configure Auth.js
- Create `lib/auth.ts`.
- Add Google/GitHub providers first.
- Optional email/password can be added later.
- Add auth route handler in `app/api/auth/[...nextauth]/route.ts`.

### RF-012: Add middleware route protection
Protect `/dashboard`, `/editor`, and `/settings`.

### RF-013: Create auth pages
Create login, signup, forgot-password UI pages under `app/(auth)`.

### RF-014: Create dashboard layout
Create protected `app/dashboard/layout.tsx` and `app/dashboard/page.tsx`.


## Implementation Logic Notes

- The app should never expose `DATABASE_URL` to the browser.
- Use UUID primary keys.
- Resumes must reference users with cascade delete.
- Auth callback should create or connect the user record.
- Middleware should redirect unauthenticated users to `/login`.
- After login, user should land on `/dashboard`.


## Suggested Files / Folders

```text
lib/db/schema.ts
lib/db/client.ts
lib/auth.ts
drizzle.config.ts
middleware.ts
app/api/auth/[...nextauth]/route.ts
app/(auth)/login/page.tsx
app/(auth)/signup/page.tsx
app/dashboard/layout.tsx
app/dashboard/page.tsx
```


## QA Checklist

- [ ] Migration runs successfully.
- [ ] User can login using configured provider.
- [ ] `/dashboard` redirects when logged out.
- [ ] `/dashboard` opens after login.
- [ ] No database credentials appear in browser console/source.


## Sprint Deliverables

- Database schema ready.
- Auth flow working.
- Protected dashboard route created.


## Git Commit Examples
```bash
git add .
git commit -m "sprint 02: database authentication and protected app"
```
