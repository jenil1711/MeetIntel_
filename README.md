# MeetIntel

**AI-powered meeting intelligence** — real-time video meetings, live transcription, persisted history, structured AI summaries, and RAG Q&A with citations.

> Forked and extended from [MeetingInsight](https://github.com/prince41773/MeetingInsight) by Prince Raiyani. See [CONTRIBUTIONS.md](./CONTRIBUTIONS.md) for what was added in this version.

**Resume / portfolio (minimal setup):** see **[RESUME.md](./RESUME.md)** — honest bullets you can use with only Clerk configured; full APIs optional later.

## Features

- Video meetings (Stream.io) with Clerk authentication
- Live transcription (Deepgram) with speaker attribution
- **MongoDB persistence** — transcripts saved per meeting
- **Meeting Intelligence hub** at `/meetings` — browse and open past sessions
- **AI summary** — decisions, action items, risks, topics (Gemini)
- **RAG Q&A** — ask questions with retrieved excerpts and sources
- **Export** — download Markdown meeting reports

## Quick start

### Prerequisites

- Node.js 18+
- MongoDB (local or [MongoDB Atlas](https://www.mongodb.com/atlas))
- API keys: [Clerk](https://clerk.com), [Stream](https://getstream.io), [Deepgram](https://deepgram.com), [Gemini](https://aistudio.google.com/apikey) (optional but recommended)

### Setup

```bash
npm install
cp .env.example .env.local
# Fill in .env.local with your keys
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

**Verify setup:** [http://localhost:3000/setup](http://localhost:3000/setup)

### Environment variables

Copy `.env.example` to `.env.local`. Important:

- Use **`DEEPGRAM_API_KEY`** (server-only), not `NEXT_PUBLIC_DEEPGRAM_API_KEY`
- Use **`GEMINI_API_KEY`** for summaries and enhanced Q&A
- Set **`MONGODB_URI`** for meeting history (required for `/meetings`)

## Project structure

```
app/
  api/meetings/          # CRUD, transcripts, finalize, summary
  api/meeting-qa/        # RAG-powered Q&A
  api/deepgram-token/    # Auth-gated Deepgram key
  (root)/(home)/meetings/ # History UI
lib/
  models/Meeting.ts      # Meeting + summary schema
  rag.ts                 # Chunk retrieval for Q&A
  meeting-summary.ts     # Gemini structured summaries
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run test:e2e` | Playwright smoke tests |

## Deploy (Vercel)

Full step-by-step: **[DEPLOY.md](./DEPLOY.md)**  
Portfolio demo script: **[DEMO_SCRIPT.md](./DEMO_SCRIPT.md)**

1. Push to your GitHub repository
2. Import in Vercel, set env vars from `.env.example`
3. Add MongoDB Atlas connection string as `MONGODB_URI`

## License

MIT — original project by Prince Raiyani; MeetIntel extensions by **Jenil** ([@jenil1711](https://github.com/jenil1711)).
