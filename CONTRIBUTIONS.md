# MeetIntel — Extensions by Jenil

This project extends [MeetingInsight](https://github.com/prince41773/MeetingInsight) by Prince Raiyani. Original video conferencing and transcription foundation; the items below were added by **Jenil** for portfolio use.

## Added in this fork

- **Rebrand** to MeetIntel with updated navigation and metadata
- **Server-secured Deepgram token** — authenticated `/api/deepgram-token`, `DEEPGRAM_API_KEY` (no public key required)
- **MongoDB persistence** — live transcript lines saved during meetings; session finalize on end
- **Meeting Intelligence hub** — `/meetings` list and `/meetings/[id]` detail with transcript viewer
- **Post-meeting AI summary** — structured JSON (summary, decisions, action items, risks, topics) via Gemini
- **Report export** — Markdown download from meeting detail
- **RAG Q&A** — retrieval-augmented answers with source citations in `/api/meeting-qa`
- **CI** — GitHub Actions lint/build and Playwright smoke test

## Suggested resume bullets

See **[RESUME.md](./RESUME.md)** for Tier A (basic / auth only) vs Tier B (full demo) wording and interview scripts.

**Tier A (use now):**

- Extended MeetingInsight into MeetIntel on Next.js 14 with Clerk auth, protected APIs, and multi-service setup/health flow
- Designed MongoDB schemas and REST routes for meetings, live transcripts, finalize, and per-user history
- Built Meeting Intelligence UI (`/meetings`) with transcript view, Markdown export, and embedded Q&A
- Secured third-party keys (auth-gated Deepgram token); added GitHub Actions lint/build and Playwright smoke tests

**Tier B (after Atlas + demo):** add Stream video, live STT persistence, Gemini summaries, and RAG Q&A bullets from RESUME.md.
