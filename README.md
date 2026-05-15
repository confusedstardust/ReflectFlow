# ReflectFlow

## AI-assisted Reflection System for Human-centered Self-awareness

**ReflectFlow** is a Human-AI Co-reflection Interface — an AI-assisted reflection platform that helps users observe emotional and cognitive patterns while preserving human interpretation and agency.

> AI observes. You interpret.

---

## Philosophy

ReflectFlow is not designed to diagnose, advise, or replace human judgment. Instead, it explores:

**How can AI support self-reflection without taking ownership of meaning-making away from the user?**

The system acts as a reflective mirror, pattern observer, and cognitive organizer — never as a therapist, emotional authority, or decision-maker.

---

## Features

- **Reflection Workspace** — A calm, minimal writing environment with auto-save
- **AI Pattern Observation** — Surfaces recurring themes, emotional vocabulary, and gentle reflection prompts without advice, diagnosis, or conclusions
- **Reflection Timeline** — Visualize emotional trends and theme frequencies over time
- **Flow Graph** — Interactive emotional state progression map (React Flow)
- **Co-reflection Interface** — AI observations side-by-side with your personal interpretation

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | TailwindCSS v4 |
| Animation | Framer Motion (`motion`) |
| Charts | Recharts |
| Flow Graph | `@xyflow/react` v12 |
| AI | DeepSeek API (deepseek-chat) |
| Database | Supabase (PostgreSQL) |
| Validation | Zod |
| Hosting | Vercel |

---

## Architecture

```mermaid
graph TD
    User[User] --> Gate[API Key Gate]
    Gate --> Workspace[Reflection Workspace]
    Workspace --> API[Next.js API Routes]
    API --> Supabase[(Supabase PostgreSQL)]
    API --> DeepSeek[DeepSeek API]
    DeepSeek --> API
    API --> Timeline[Timeline Charts]
    API --> Flow[Flow Graph]
    Workspace --> Insights[AI Insights Panel]
    Insights --> Interpretation[Human Interpretation]
    Interpretation --> CoReflection[Co-reflection View]
```

### Database Schema

```
reflections ──1:1──> ai_insights
reflections ──1:1──> interpretations
reflections ──1:1──> emotional_states
(tracked_themes — denormalized theme recurrence)
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- A [Supabase](https://supabase.com) project
- A [DeepSeek](https://platform.deepseek.com) API key

### Setup

```bash
git clone <repo-url>
cd reflectflow
npm install
cp .env.example .env.local
```

Fill in your `.env.local`:

```env
DEEPSEEK_API_KEY=sk-your-key
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
GATE_API_KEY=your-chosen-access-key
```

### Database

Run the migration in `supabase/migrations/00001_initial_schema.sql` in your Supabase SQL Editor. For demo data, also run `supabase/seed.sql`.

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Enter your `GATE_API_KEY` to access the app.

---

## Ethical Design

ReflectFlow is designed with explicit ethical boundaries:

- **AI does not diagnose** — The system never labels disorders, provides medical interpretation, or claims psychological authority
- **AI surfaces patterns** — It focuses on recurring themes, emotional vocabulary, and reflection prompts
- **Humans own interpretation** — The user is always the meaning-maker, decision-maker, and final interpreter
- **Reflection over productivity** — The platform encourages awareness and observation, not optimization or behavioral control

The system prompt and structured output schema enforce these boundaries in code. The UI intentionally uses language like "What the AI noticed" (not "Your AI analysis") and "My interpretation" (not "Feedback" or "Response").

---

## Project Roadmap

- [x] MVP: Text reflection workspace
- [x] MVP: AI pattern observation (DeepSeek)
- [x] MVP: Reflection timeline & charts
- [x] MVP: Interactive flow graph
- [x] MVP: Co-reflection interface
- [ ] Voice-to-text input
- [ ] Multi-week pattern detection
- [ ] Local-only storage mode
- [ ] Data export
- [ ] Encrypted reflection vault

---

## License

MIT

---

Built as an exploration in Human-AI Interaction, AI Ethics, and Reflective Technologies.
