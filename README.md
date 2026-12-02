<div align="center">
  <h1>mockyone</h1>
  <p>
    <strong>3D Adaptive AI Mock Interview Platform</strong>
  </p>
  <p>
    Master technical, behavioral, and system design interviews with <strong>NOVA</strong> — an interactive 3D AI interviewer featuring real-time voice conversations, resume-grounded vector search, an embedded Monaco code sandbox, client-side posture analysis, and structured Zod diagnostic reports.
  </p>
</div>

---

## Key Features

- **Interactive 3D AI Interviewer (NOVA)**
  - Real-time 3D WebGL robot rendered cleanly via `@splinetool/runtime` with transparent theme blending and state-reactive bias lighting (`idle`, `listening`, `thinking`, `speaking`), plus a procedural holographic fallback orb (`FallbackOrb`).
- **Immersive 3D Workstation Room**
  - Dual perspective modes inside live sessions (`Desk View` and `Monitor Focus`, plus a flat `2D Flat` toggle) with a built-in OS-style workspace (`MOCKYONE OS`).
- **Resume & JD Vector Grounding**
  - PDF resume parsing (`pdf-parse`) and semantic chunk indexing using **MongoDB Atlas Vector Search** so interview questions target your real project history and role gaps.
- **Swappable Multi-Provider AI Engine**
  - Unified Vercel AI SDK (`ai`) integration supporting **Google Gemini** (default), **OpenAI**, and **Anthropic** (`AI_PROVIDER=gemini | openai | anthropic`).
- **Dual-Engine Voice Loop**
  - Streaming speech-to-text and neural text-to-speech pipeline with barge-in / interruption support (`Deepgram` / `ElevenLabs` + native browser Web Speech API fallback).
- **Embedded Monaco Code Sandbox**
  - Live multi-language coding environment (`@monaco-editor/react`) directly inside the interview room so NOVA can inspect your implementation and edge cases.
- **Privacy-First Architecture**
  - **Zero Audio Retention**: voice turns are processed in ephemeral memory and never persisted as raw audio.
  - **Client-Side Vision Processing**: camera posture/gaze analysis runs locally in the browser; no webcam stream leaves your device.
- **Structured Diagnostic Scoring & 7-Day Prep Plan**
  - End-of-session evaluation validated with **Zod** schemas covering technical depth, STAR methodology, communication clarity, and a tailored 7-day improvement roadmap.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework** | Next.js 16 (`App Router`), React 19, TypeScript |
| **Styling & UI** | Tailwind CSS v4, Lucide Icons, Framer Motion, GSAP |
| **3D & Graphics** | `@splinetool/runtime`, Three.js, `@react-three/fiber`, `@react-three/drei` |
| **AI & Agents** | Vercel AI SDK (`ai`), `@ai-sdk/google`, `@ai-sdk/openai`, `@ai-sdk/anthropic`, Zod |
| **Database & RAG** | MongoDB Atlas, Mongoose, Atlas Vector Search (`$vectorSearch`) |
| **Authentication** | Clerk (`@clerk/nextjs`) |
| **Code Editor** | Monaco Editor (`@monaco-editor/react`) |
| **Voice & Telemetry** | Deepgram, ElevenLabs, Web Speech API, Upstash Redis, Razorpay |
| **Testing & Tooling** | Vitest, Testing Library, ESLint, Prettier, `@t3-oss/env-nextjs` |

---

## Application Flow

```mermaid
flowchart LR
    A["Landing Page (/)"] --> B["Onboarding (/onboarding)"]
    B --> C["Resume Upload (/onboarding/resume)"]
    C --> D["MongoDB Atlas Vector Indexing"]
    D --> E["Interview Setup (/interview/new)"]
    E --> F["Live 3D Workstation (/interview/[id])"]
    F --> G["Voice + Monaco Sandbox + NOVA 3D AI"]
    G --> H["Zod Report & 7-Day Plan"]
```

---

## Project Structure

```text
src/
├── app/
│   ├── actions/             # Next.js Server Actions (profile, resume, interview)
│   ├── api/
│   │   ├── interview/[id]/  # Streaming AI interviewer chat endpoint
│   │   └── voice/tts/       # Neural TTS synthesis endpoint
│   ├── interview/           # Setup (/interview/new) & live session (/interview/[id])
│   ├── onboarding/          # Role calibration & PDF resume ingestion
│   ├── sign-in/ & sign-up/  # Clerk auth routes
│   ├── globals.css          # Dark-first Tailwind v4 design tokens & motion rules
│   ├── layout.tsx           # Root shell (AuthProvider, ThemeProvider, Navbar, Footer)
│   └── page.tsx             # Landing page sections & CTA banner
├── components/
│   ├── 3d/                  # SplineRobot, AvatarCanvas, FallbackOrb, Hero3DWrapper
│   ├── interview/           # DeskWorkstationRoom, InterviewScreenOS, Monaco & Camera panels
│   ├── landing/             # Hero, How It Works, Features, Testimonials, Pricing, FAQ, CTA
│   ├── layout/              # Responsive Navbar & 4-column SaaS Footer
│   ├── onboarding/          # Candidate target profile form
│   ├── resume/              # Resume uploader
│   └── ui/                  # Reusable primitives (Button, Card, Badge, Container, Logo)
├── lib/
│   ├── ai/                  # Provider registry, embeddings, question planner & prompts
│   ├── db/                  # Mongoose connection & models (User, Resume, Interview, Report...)
│   ├── schemas/             # Zod schemas for onboarding & interview setup
│   └── voice/               # Voice session hook, STT & TTS abstractions
└── tests/                   # Vitest unit & integration test suite
```

---

## Getting Started

### Prerequisites

- **Node.js** 20+
- **pnpm** (recommended) or npm
- **MongoDB Atlas** cluster (see [docs/atlas-setup.md](docs/atlas-setup.md) for configuring the `vector_index` search index)

### 1. Clone & Install Dependencies

```bash
git clone https://github.com/Logamithrancb/ai-mock-interview-version2.git
cd ai-mock-interview-version2
pnpm install
```

### 2. Configure Environment Variables

Copy the template and populate your API keys in `.env.local`:

```bash
cp .env.example .env.local
```

Key environment variables (validated via `src/env.ts`):

| Variable | Description |
| :--- | :--- |
| `MONGODB_URI` | MongoDB Atlas connection string |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` / `CLERK_SECRET_KEY` | Clerk authentication credentials |
| `AI_PROVIDER` | Active LLM provider: `gemini` (default), `openai`, or `anthropic` |
| `GEMINI_API_KEY` / `OPENAI_API_KEY` / `ANTHROPIC_API_KEY` | API key for the selected AI provider |
| `DEEPGRAM_API_KEY` / `ELEVENLABS_API_KEY` | Optional streaming voice STT/TTS keys |
| `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` | Optional Redis rate limiting & caching |
| `NEXT_PUBLIC_RAZORPAY_KEY_ID` / `RAZORPAY_KEY_SECRET` | Optional Razorpay billing keys |

### 3. Start the Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `pnpm dev` | Starts the Next.js development server |
| `pnpm build` | Builds the production bundle (`next build --webpack`) |
| `pnpm start` | Runs the compiled production server |
| `pnpm lint` | Runs ESLint across the codebase |
| `pnpm test` | Runs all Vitest suites once (`vitest run`) |
| `pnpm test:watch` | Runs Vitest in interactive watch mode |

---

## Deployment

`mockyone` is pre-configured for **Vercel**:

1. Import the repository (`Logamithrancb/ai-mock-interview-version2`) in Vercel.
2. Add the environment variables from `.env.example` in your Vercel project settings.
3. Deploy — Vercel will run `pnpm build` and serve the application automatically.

---

## Author & Contact

- **Logamithran B**
- Email: `logamithrancb@gmail.com`
- LinkedIn: [Logamithran Balasubramaniam](https://www.linkedin.com/in/logamithran-balasubramaniam-6160b4283/)
- GitHub: [@Logamithrancb](https://github.com/Logamithrancb)
