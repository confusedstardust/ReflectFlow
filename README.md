# SoulSync

## AI-assisted Reflection System for Human-centered Self-awareness

**SoulSync** is a Human-AI Co-reflection Interface — an AI-assisted reflection platform that helps users observe emotional and cognitive patterns while preserving human interpretation and agency.

> AI observes. You interpret.

---

## Philosophy

SoulSync is not designed to diagnose, advise, or replace human judgment. Instead, it explores:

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
| Database | MySQL |
| Validation | Zod |
| Hosting | VPS (systemd + Nginx) |

---

## Architecture

```mermaid
graph TD
    User[User] --> Auth[Auth Gate]
    Auth --> Workspace[Reflection Workspace]
    Workspace --> API[Next.js API Routes]
    API --> MySQL[(MySQL)]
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

- Node.js 20+
- MySQL 5.7+ (local or remote)
- A [DeepSeek](https://platform.deepseek.com) API key

### Local Development

```bash
git clone https://github.com/confusedstardust/ReflectFlow.git
cd ReflectFlow
npm install
cp .env.example .env.local
```

Fill in your `.env.local`:

```env
DEEPSEEK_API_KEY=sk-your-deepseek-api-key
MYSQL_HOST=localhost
MYSQL_PORT=3306
MYSQL_USER=root
MYSQL_PASSWORD=your-mysql-password
MYSQL_DATABASE=soulsync
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Run database migrations:

```bash
mysql -u root -p < mysql/schema.sql
mysql -u root -p < mysql/migrations/00002_auth.sql
```

Start the dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Register an account or continue as guest.

---

## Deployment (Linux Server)

One-click deploy for Ubuntu/Debian with systemd + Nginx:

```bash
ssh your-server
sudo bash deploy/deploy.sh
```

The script handles: Node.js + Nginx installation, git clone, `.env` setup, npm build, MySQL migrations, systemd service, and Nginx reverse proxy configuration.

For updates after code changes, re-run the same script — it pulls, builds, migrates, and restarts automatically.

Useful management commands:

```bash
systemctl status soulsync          # check service status
journalctl -u soulsync -f          # tail logs
systemctl restart soulsync         # restart app
```

---

## Ethical Design

SoulSync is designed with explicit ethical boundaries:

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
