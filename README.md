# 🚀 ResumeForge - Next-Gen ATS-Friendly CV Generator

<p align="center">
  <img src="./public/screenshots/landing.png" alt="ResumeForge Landing Page" width="800"/>
</p>

ResumeForge is a next-generation, AI-powered, ATS-friendly CV Generator platform built with Next.js 15. It allows users to go from a blank page to a job-ready CV in minutes, providing a real-time editor, dynamic ATS-friendly templates, and powerful AI-driven content suggestions.

## 📸 Screenshots

<p align="center">
  <img src="./public/screenshots/dashboard.png" alt="Dashboard & ATS Score" width="400"/>
  <img src="./public/screenshots/templates.png" alt="Template Selection" width="400"/>
</p>
<p align="center">
  <img src="./public/screenshots/editor-experience.png" alt="Live Editor - Experience" width="400"/>
  <img src="./public/screenshots/editor-skills.png" alt="Live Editor - Skills" width="400"/>
</p>

## 🌟 Vision & Why This Is Different

Most resume builders are just form-fillers with templates. **ResumeForge** is an AI-first, ATS-optimized resume builder where users go from a blank page to a job-ready CV in under 10 minutes, with real-time ATS feedback and job-description-aware suggestions that competitors usually charge premium subscriptions for.

### 🔥 Unique Differentiators
- **Real-time ATS Score (0–100):** Free, live ATS scoring with a detailed breakdown.
- **AI Content Generator:** Free job titles, bullet points, and summaries using Groq/Gemini APIs.
- **Job Description Matcher:** Paste a JD and get a keyword match percentage heatmap.
- **Multi-format Export:** Export to PDF, DOCX, JSON, plain text, and HTML.
- **Public Shareable URL:** Generate a custom slug for your resume with analytics tracking.

## ✨ Complete Feature List

### 🟢 Core Features
- User authentication (Email, Google, GitHub)
- Drag-and-drop CV builder with side-by-side live preview
- 15+ ATS-friendly templates with customizable themes
- Comprehensive sections: Personal info, Summary, Experience, Education, Skills, Projects, etc.
- High-quality, ATS-readable PDF export
- Mobile responsive editor with auto-save

### 🔵 Advanced AI Integrations
- **AI Bullet Point Improver:** Rewrite weak bullets using the STAR/CAR method.
- **Grammar & Spell Checker:** Powered by the LanguageTool API.
- **Cover Letter Builder:** AI-powered, context-aware, and tailored to the job.
- **Interview Prep:** AI generates likely interview questions directly from your CV.
- **Skills Gap Analysis:** Compare your CV against job postings to identify missing skills.

## 🛠️ Tech Stack — 100% Free Tools

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router, React 19)
- **Language:** TypeScript
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/) & [shadcn/ui](https://ui.shadcn.com/)
- **State Management:** [Zustand](https://zustand-demo.pmnd.rs/) with persist middleware & TanStack Query
- **Database:** [Supabase](https://supabase.com/) (PostgreSQL)
- **ORM:** [Drizzle ORM](https://orm.drizzle.team/)
- **Authentication:** [NextAuth.js v5 (Auth.js)](https://authjs.dev/)
- **AI APIs:** Groq (Llama 3.3) & Google Gemini API
- **PDF Generation:** @react-pdf/renderer

---

## 🚀 Getting Started

### Prerequisites
Make sure you have installed:
- [Node.js](https://nodejs.org/) (v18.17 or higher)
- npm, pnpm, yarn, or bun

### 1. Clone & Install Dependencies
```bash
# Clone the repository
git clone <your-repository-url>
cd ATS

# Install dependencies
npm install
```

### 2. Configure Environment Variables
Create a `.env.local` file in the root of the project and populate it with the necessary details:

```env
# Application URL
NEXT_PUBLIC_APP_URL="http://localhost:3000"

# Database (Supabase DB URI)
DATABASE_URL="postgresql://postgres.[YOUR_PROJECT_REF]:[YOUR_PASSWORD]@aws-0-[REGION].pooler.supabase.com:6543/postgres"

# NextAuth Configuration
AUTH_SECRET="YOUR_RANDOM_SECRET" # Generate via `openssl rand -base64 32`
AUTH_GOOGLE_ID="oauth-google-id"
AUTH_GOOGLE_SECRET="oauth-google-secret"
AUTH_GITHUB_ID="oauth-github-id"
AUTH_GITHUB_SECRET="oauth-github-secret"

# AI Integration (Optional for core editor functionality)
GROQ_API_KEY="your-groq-api-key"
GOOGLE_GENERATIVE_AI_API_KEY="your-gemini-key"
```

### 3. Database Setup 
If you want to use the full feature set (beyond Demo mode), push the Drizzle schema to your Postgres database:

```bash
# Push schema changes to your database
npx drizzle-kit push
```

### 4. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser. 

---

## 💡 Demo Mode & Authentication

Currently, the application features an easy-to-use **Demo Mode**:
1. Navigate to `/login`.
2. Click **"Continue in demo mode"**.
3. This will create a local cookie session and map your resume interactions to your browser's local storage instead of rejecting you for not having the database configured.
4. To test full Auth.js integration natively, configure the NextAuth adapters and environment secrets.

---

## 🏗️ Project Structure Highlights
- `/app` - Next.js App Router (pages, layouts, auth workflows).
- `/components` - Reusable UI, editor segments, and rendered templates.
- `/lib` - Core logic including AI service clients, DB/Drizzle configuration, and PDF rendering utilities.
- `/hooks` - Shared lifecycle and calculation hooks (like `useAutoSave`).
- `/stores` - Zustand global state persistence.

## 📄 License
This project is intended for personal/open-source usage based on the guidelines. See the standard repository documentation for specific licensing. 