# Deploy MeetIntel (Vercel + MongoDB Atlas)

Step-by-step guide to get a **live demo URL** for your resume.

## 1. Push to your own GitHub repo

```bash
cd AI-Insights-master
git init
git add .
git commit -m "MeetIntel: meeting intelligence platform with MongoDB, RAG, and AI summaries"
```

Create a **new empty repo** on GitHub (e.g. `yourusername/meetintel`), then:

```bash
git remote add origin https://github.com/YOUR_USERNAME/meetintel.git
git branch -M main
git push -u origin main
```

> Keep attribution to the original [MeetingInsight](https://github.com/prince41773/MeetingInsight) project in README and CONTRIBUTIONS.md.

---

## 2. MongoDB Atlas (free tier)

1. Go to [mongodb.com/atlas](https://www.mongodb.com/cloud/atlas/register)
2. Create a free **M0** cluster
3. **Database Access** → add user + password
4. **Network Access** → Add IP `0.0.0.0/0` (allow from anywhere — required for Vercel)
5. **Connect** → Drivers → copy connection string:
   ```
   mongodb+srv://USER:PASSWORD@cluster0.xxxxx.mongodb.net/meetintel?retryWrites=true&w=majority
   ```

---

## 3. API keys (all free tiers available)

| Service | URL | Env variable |
|---------|-----|----------------|
| Clerk | [clerk.com](https://clerk.com) | `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY` |
| Stream | [getstream.io](https://getstream.io) | `NEXT_PUBLIC_STREAM_API_KEY`, `STREAM_SECRET_KEY` |
| Deepgram | [deepgram.com](https://deepgram.com) | `DEEPGRAM_API_KEY` |
| Gemini | [aistudio.google.com](https://aistudio.google.com/apikey) | `GEMINI_API_KEY` |

### Clerk production URLs

In Clerk Dashboard → **Paths** / **Domains**, add your Vercel URL:

- Sign-in URL: `https://YOUR_APP.vercel.app/sign-in`
- Sign-up URL: `https://YOUR_APP.vercel.app/sign-up`
- After sign-in redirect: `https://YOUR_APP.vercel.app`

---

## 4. Deploy on Vercel

1. [vercel.com](https://vercel.com) → **Add New Project** → Import your GitHub repo
2. **Root Directory**: leave as `.` (project root)
3. **Environment Variables** — add every line from `.env.example`:

```
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_live_...
CLERK_SECRET_KEY=sk_live_...
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up

NEXT_PUBLIC_STREAM_API_KEY=...
STREAM_SECRET_KEY=...

DEEPGRAM_API_KEY=...
GEMINI_API_KEY=...
MONGODB_URI=mongodb+srv://...

NEXT_PUBLIC_APP_URL=https://YOUR_APP.vercel.app
NEXT_PUBLIC_BASE_URL=https://YOUR_APP.vercel.app
```

4. Click **Deploy**

---

## 5. Verify production

1. Open `https://YOUR_APP.vercel.app/setup` — all checks green
2. Open `https://YOUR_APP.vercel.app/api/health` — JSON with `"status":"ok"`
3. Sign in → join meeting → **Live Transcript** → Start → speak → Stop
4. Leave call → should land on `/meetings/[id]`
5. **Generate AI Summary** → **Export Report**

---

## 6. Resume checklist

- [ ] Live URL on resume / LinkedIn
- [ ] GitHub repo link (your fork, not a zip download)
- [ ] 60–90s Loom demo (see `DEMO_SCRIPT.md`)
- [ ] 2–3 bullet points from `CONTRIBUTIONS.md`

---

## Troubleshooting

| Issue | Fix |
|-------|-----|
| Insights page empty | Check `MONGODB_URI` on Vercel; Atlas IP whitelist |
| Transcription won’t start | `DEEPGRAM_API_KEY` set; allow mic in browser |
| Summary fails | `GEMINI_API_KEY` set; transcript must have lines |
| 401 on Deepgram token | User must be signed in (Clerk) |
| Stream call fails | Verify Stream keys; check Clerk user is logged in |

---

## Local development

```bash
cp .env.example .env.local
# fill keys
npm install
npm run dev
```

Open [http://localhost:3000/setup](http://localhost:3000/setup) to verify configuration.
