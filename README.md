# 🚀 ResumeForge

ResumeForge is a next-generation, AI-powered, ATS-friendly CV Generator platform built with Next.js 15. It allows users to go from a blank page to a job-ready CV in minutes, providing a real-time editor, dynamic ATS-friendly templates, and (soon) powerful AI-driven content suggestions.

## ✨ Features

- **Live Editor & Preview:** Drag-and-drop resume builder with a side-by-side real-time preview.
- **ATS Optimization:** Templates engineered to pass Applicant Tracking Systems without missing critical data.
- **AI-Powered (In Progress):** Integrations to improve bullet points, fix grammar, and generate professional summaries using Groq/Gemini APIs.
- **Demo Mode:** Bypass authentication and test the editor instantly using local browser storage.
- **Multi-Template & Themes:** Switch seamlessly between various templates and color schemes.
- **Auto-save:** Keeps your progress safe incrementally.

## 🛠️ Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router, React 19)
- **Language:** TypeScript
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/) & [shadcn/ui](https://ui.shadcn.com/)
- **State Management:** [Zustand](https://zustand-demo.pmnd.rs/) with persist middleware
- **Database:** [Supabase](https://supabase.com/) (PostgreSQL)
- **ORM:** [Drizzle ORM](https://orm.drizzle.team/)
- **Authentication:** [NextAuth.js v5 (Auth.js)](https://authjs.dev/)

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