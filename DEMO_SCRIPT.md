# 90-second demo script (Loom / screen recording)

Use this script for your portfolio video. Record at **1280×720**, show your face in a small corner optional.

**Before recording:** Deploy to Vercel, all setup checks green at `/setup`, second browser tab or incognito for “guest” optional.

---

## 0:00 – 0:10 | Hook

> “This is **MeetIntel** — a meeting intelligence platform I built on Next.js. It records live calls, transcribes speech in real time, stores everything in MongoDB, and uses Gemini for summaries and Q&A with citations.”

**Show:** Home page with MeetIntel branding and Insights cards.

---

## 0:10 – 0:35 | Live meeting + transcription

> “I’ll start a video meeting powered by Stream and Clerk auth, then turn on live transcription with Deepgram.”

**Do:**

1. Click **New Meeting** (or join existing)
2. Enter call → open **Live Transcript** panel (document icon)
3. Click **Start** → say 2–3 sentences out loud:
   - “We need to ship the dashboard by Friday.”
   - “Alex will own the API integration.”
4. Click **Stop**

> “Each final line is persisted to MongoDB with speaker attribution.”

**Show:** Transcript lines appearing; optional “View insights” link.

---

## 0:35 – 0:50 | Leave → Insights

> “When I leave the call, I’m taken straight to the meeting intelligence view.”

**Do:** Leave call (hang up) → lands on `/meetings/[id]`

> “Here’s the full transcript from the database.”

**Show:** Transcript list on the left.

---

## 0:50 – 1:15 | AI summary + Q&A + export

> “One click generates a structured summary — decisions, action items, risks, and topics.”

**Do:** Click **Generate AI Summary** → wait → scroll summary

> “I can ask questions with RAG — it retrieves relevant excerpts and cites sources.”

**Do:** In Q&A panel, ask: **“Who owns the API work?”** or **“What’s the deadline?”**

**Show:** Answer + Sources section at bottom

> “And I can export a Markdown report for stakeholders.”

**Do:** Click **Export Report**

---

## 1:15 – 1:30 | Close

> “The stack is Next.js 14, TypeScript, Stream, Clerk, Deepgram, MongoDB, and Gemini — with CI and Playwright tests on GitHub. Link in the description. Thanks for watching.”

**Show:** Brief flash of `/meetings` list + GitHub repo README.

---

## One-liner for LinkedIn post

Built **MeetIntel**: real-time meeting transcription → MongoDB → LLM summaries → RAG Q&A with citations. Next.js · Stream · Deepgram · Gemini. [Live demo](#) · [GitHub](#)
