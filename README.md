# PrepPilot — AI Interview Coach

Practice job interviews with a personal AI coach. PrepPilot runs realistic mock
interviews tailored to your resume and target role, then grades your answers on
communication, technical depth, and confidence — with feedback that actually
helps you improve.

Built as a production-grade SaaS: Next.js 15, React 19, TypeScript, Prisma 7,
Clerk, a provider-agnostic LLM layer, and **on-device** speech-to-text.

> **Runs with zero API keys.** Every external service (auth, database, storage,
> LLM) degrades gracefully to a built-in fallback, so `pnpm install && pnpm dev`
> gives you a fully explorable app seeded with realistic demo data. Add keys to
> switch on the real integrations — no code changes.

---

## ✨ Features

- **Landing page** — animated hero, features, pricing (monthly/annual), testimonials, FAQ, dark mode, fully responsive.
- **Authentication** — Clerk (email, Google, GitHub) with a graceful demo mode when unconfigured.
- **Resume upload** — PDF parsed **locally in the browser** with pdf.js; an LLM extracts a structured profile (skills, technologies, experience, projects, education).
- **Interview creation** — pick a role (SWE, Frontend, Backend, AI/ML, Data, PM, HR, custom), difficulty, duration, mode, and question types.
- **AI interview session** — natural, one-question-at-a-time conversation with resume-aware questions and follow-ups; **chat** or **voice** mode.
- **Voice mode** — record your mic, transcribe with a **local Whisper model** (Transformers.js, WASM — no API), and hear questions read aloud via the browser SpeechSynthesis API.
- **Evaluation** — a detailed scorecard: overall score, eight graded dimensions, strengths, weaknesses, areas to improve, and a hiring recommendation.
- **AI roadmap** — a personalized study plan (DSA, system design, projects, behavioral) with curated resources.
- **Dashboard & analytics** — stat cards, score-trend & skill-radar charts, weekly/monthly activity, recent interviews, strengths/focus.
- **History** — every session saved and reopenable, with full transcripts.
- **Settings** — theme, data export (JSON), and account deletion.
- **Admin** — platform overview (users, interviews, completion rate, average score).
- **Gamification** — interview streaks and achievement badges.

## 🧱 Tech stack

| Area        | Choice                                                                 |
| ----------- | ---------------------------------------------------------------------- |
| Framework   | Next.js 15 (App Router, Turbopack) · React 19 · TypeScript             |
| Styling     | Tailwind CSS v4 · shadcn-style components · Framer Motion (`motion`)   |
| Auth        | Clerk (optional)                                                       |
| Database    | PostgreSQL / Supabase + Prisma 7 (optional)                            |
| Storage     | Supabase Storage (optional)                                            |
| LLM         | Vercel AI SDK v7 → Groq · Gemini · OpenRouter · built-in mock          |
| Speech      | Whisper via Transformers.js (STT) · SpeechSynthesis (TTS)              |
| PDF         | pdf.js (`pdfjs-dist`) — local extraction                               |
| Charts      | Recharts                                                               |
| Validation  | Zod                                                                    |
| Deployment  | Vercel                                                                 |

## 🚀 Quick start

```bash
pnpm install      # also generates the Prisma client + copies the pdf worker
pnpm dev          # http://localhost:3000
```

That's it — no keys required. You'll land in **demo mode** with a seeded user,
five graded interviews, a roadmap, and achievements.

### Turn on the real integrations

Copy the env template and fill in whichever services you want:

```bash
cp .env.example .env.local
```

Everything is optional and independent — add only what you need:

| Variable                                                 | Unlocks                                         |
| -------------------------------------------------------- | ----------------------------------------------- |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` + `CLERK_SECRET_KEY` | Real auth (email, Google, GitHub)               |
| `DATABASE_URL` (+ `DIRECT_URL`)                          | Postgres persistence (Supabase)                 |
| `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY`             | Resume file storage                             |
| `GROQ_API_KEY` / `GEMINI_API_KEY` / `OPENROUTER_API_KEY` | Real LLM (priority: Groq → Gemini → OpenRouter) |

With a database configured:

```bash
pnpm db:push      # apply the schema
pnpm db:seed      # (optional) load the demo dataset
```

> **No database handy?** `pnpm db:local` starts a real Postgres in-process
> (PGlite — no Docker). Point `DATABASE_URL` + `DIRECT_URL` at
> `postgresql://postgres:postgres@127.0.0.1:5432/postgres` and set `PG_POOL_MAX=1`.

## 📚 Documentation

- [Installation guide](docs/INSTALLATION.md)
- [Deployment guide](docs/DEPLOYMENT.md) (Vercel)
- [Architecture](docs/ARCHITECTURE.md) (diagrams + design)
- [Database schema](docs/DATABASE.md)
- [API & server actions](docs/API.md)

## 📁 Project structure

```
src/
├── app/
│   ├── (auth)/            # sign-in / sign-up (Clerk or demo card)
│   ├── (app)/             # authenticated app shell (dashboard, interviews, …)
│   ├── api/               # route handlers (data export)
│   ├── layout.tsx         # root layout, theme + optional Clerk provider
│   └── page.tsx           # marketing landing page
├── components/            # UI (marketing, app, interview, dashboard, …)
├── generated/prisma/      # generated Prisma client (gitignored)
├── hooks/                 # custom hooks (e.g. useVoiceRecorder)
└── lib/
    ├── ai/                # provider-agnostic LLM layer + mock engine
    ├── auth/              # optional-auth helpers (server + client)
    ├── db/                # Prisma client, in-memory store, repository facade
    ├── voice/             # Whisper (STT) + SpeechSynthesis (TTS)
    └── …                  # analytics, labels, types, interview config
```

## 📜 Scripts

| Script            | Description                             |
| ----------------- | --------------------------------------- |
| `pnpm dev`        | Start the dev server (Turbopack)        |
| `pnpm build`      | Production build                        |
| `pnpm start`      | Run the production build                |
| `pnpm lint`       | ESLint                                  |
| `pnpm typecheck`  | `tsc --noEmit`                          |
| `pnpm db:push`    | Push the Prisma schema to the database  |
| `pnpm db:migrate` | Create + apply a migration              |
| `pnpm db:seed`    | Seed the demo dataset                   |
| `pnpm db:studio`  | Open Prisma Studio                      |
| `pnpm db:local`   | Run a real local Postgres (PGlite, no Docker) |

## ☁️ Deployment

Deploy to Vercel in a few clicks — see the [deployment guide](docs/DEPLOYMENT.md).
Add your environment variables in the Vercel dashboard; the app works with any
subset of them.

## 📄 License

[MIT](LICENSE)
