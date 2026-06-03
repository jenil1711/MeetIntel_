# Path A — Local setup (step by step)

Work through these in order. Each step links to a free tier.

---

## Step 1 — Environment file

`.env.local` was created from `.env.example`. Open it in your editor:

```
AI-Insights-master/.env.local
```

---

## Step 2 — Clerk (auth) — **do this first** (~5 min)

The app will not load until Clerk keys are set (you’ll see “Missing Clerk Secret Key”).

1. Go to https://dashboard.clerk.com → **Add application**
2. Name it `MeetIntel Local`
3. Copy keys into `.env.local`:
   - **Publishable key** → `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
   - **Secret key** → `CLERK_SECRET_KEY`
4. Clerk → **Paths**: ensure sign-in `/sign-in`, sign-up `/sign-up`

---

## Step 3 — Stream (video) — ~5 min

1. Go to https://getstream.io → sign up → **Create app**
2. Copy into `.env.local`:
   - **Key** → `NEXT_PUBLIC_STREAM_API_KEY`
   - **Secret** → `STREAM_SECRET_KEY`

---

## Step 4 — Deepgram (transcription) — ~3 min

1. https://console.deepgram.com → sign up (free credits)
2. **API Keys** → Create key → paste into `DEEPGRAM_API_KEY`

---

## Step 5 — Gemini (summary + Q&A) — ~2 min

1. https://aistudio.google.com/apikey → **Create API key**
2. Paste into `GEMINI_API_KEY`

---

## Step 6 — MongoDB — pick one

### Option A: MongoDB Atlas (easiest, no local install)

1. https://www.mongodb.com/atlas → free M0 cluster
2. Create DB user + password
3. Network Access → **Allow access from anywhere** (`0.0.0.0/0`)
4. Connect → Drivers → copy URI:
   ```
   MONGODB_URI=mongodb+srv://USER:PASS@cluster....mongodb.net/meetintel?retryWrites=true&w=majority
   ```

### Option B: Local MongoDB

1. Install https://www.mongodb.com/try/download/community (or `winget install MongoDB.Server`)
2. Start MongoDB service
3. Keep default in `.env.local`:
   ```
   MONGODB_URI=mongodb://localhost:27017/meetintel
   ```

---

## Step 7 — Run the app

```powershell
cd "c:\Users\Admin\Downloads\AI-Insights-master\AI-Insights-master"
npm run dev
```

Open:

| URL | Purpose |
|-----|---------|
| http://localhost:3000/setup | All green = ready |
| http://localhost:3000 | Home |
| http://localhost:3000/sign-up | Create account |

---

## Step 8 — Full test (5 min)

1. **Sign up** / sign in
2. **New Meeting** → join call
3. Click **document icon** (Live Transcript) → **Start**
4. Speak for 20–30 seconds → **Stop**
5. **Hang up** → you should land on `/meetings/[id]`
6. **Generate AI Summary** → ask Q&A → **Export Report**
7. Sidebar **Insights** → see your meeting listed

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| `/setup` shows red items | Fill that key in `.env.local`, restart `npm run dev` |
| Stream API key missing | Set `NEXT_PUBLIC_STREAM_API_KEY` |
| Transcription error | `DEEPGRAM_API_KEY` + allow microphone |
| Insights empty | MongoDB not connected — fix `MONGODB_URI` |
| Changes not applied | Stop dev server (Ctrl+C), run `npm run dev` again |

---

## After local works

→ Follow **DEPLOY.md** for Vercel  
→ Record demo with **DEMO_SCRIPT.md**
