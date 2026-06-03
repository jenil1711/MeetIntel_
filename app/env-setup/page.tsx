import Link from 'next/link';
import { getEnvStatus } from '@/lib/env-config';

const services = [
  {
    id: 'clerk',
    name: 'Clerk (required)',
    vars: ['NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY', 'CLERK_SECRET_KEY'],
    url: 'https://dashboard.clerk.com/last-active?path=api-keys',
    hint: 'API Keys → copy Publishable + Secret into .env.local, then restart npm run dev',
  },
  {
    id: 'stream',
    name: 'Stream (video meetings)',
    vars: ['NEXT_PUBLIC_STREAM_API_KEY', 'STREAM_SECRET_KEY'],
    url: 'https://dashboard.getstream.io/',
    hint: 'Create app → copy Key and Secret',
  },
  {
    id: 'deepgram',
    name: 'Deepgram (live transcription)',
    vars: ['DEEPGRAM_API_KEY'],
    url: 'https://console.deepgram.com/project/*/keys',
    hint: 'Or skip and use free Web Speech in the transcript panel',
  },
  {
    id: 'gemini',
    name: 'Gemini (AI summary & Q&A)',
    vars: ['GEMINI_API_KEY'],
    url: 'https://aistudio.google.com/apikey',
    hint: 'Optional but recommended for summaries',
  },
  {
    id: 'mongodb',
    name: 'MongoDB (meeting history)',
    vars: ['MONGODB_URI'],
    url: 'https://www.mongodb.com/cloud/atlas/register',
    hint: 'Atlas free tier — paste mongodb+srv://... URI (not localhost unless MongoDB is installed)',
  },
] as const;

export default function EnvSetupPage() {
  const status = getEnvStatus();
  const clerkReady = status.clerk;

  return (
    <main className="min-h-screen bg-dark-2 px-6 py-12 text-white">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-3xl font-bold">MeetIntel setup</h1>
        <p className="mt-2 text-sky-2">
          Add API keys to <code className="text-white">.env.local</code> in the
          project folder, then restart the dev server.
        </p>

        {!clerkReady && (
          <div className="mt-6 rounded-lg border border-red-500/40 bg-red-900/20 p-4 text-red-200">
            <strong>Browser error fix:</strong> Clerk keys are missing from{' '}
            <code>.env.local</code>. You created the Clerk app — now paste both
            keys from the dashboard (see step 1 below).
          </div>
        )}

        <p className="mt-4 text-sm text-slate-400">
          Fastest way: run in PowerShell from the project folder:{' '}
          <code className="block mt-2 rounded bg-dark-1 p-2 text-green-300">
            node scripts/configure-env.mjs
          </code>
        </p>

        <ol className="mt-8 space-y-6">
          {services.map((s, i) => {
            const ok = status[s.id as keyof typeof status];
            return (
              <li
                key={s.id}
                className="rounded-xl border border-dark-3 bg-dark-1 p-5"
              >
                <div className="flex items-center justify-between gap-4">
                  <h2 className="font-semibold">
                    {i + 1}. {s.name}
                  </h2>
                  <span
                    className={`text-sm ${ok ? 'text-green-400' : 'text-amber-400'}`}
                  >
                    {ok ? 'Configured' : 'Missing'}
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-400">{s.hint}</p>
                <p className="mt-2 font-mono text-xs text-sky-2">
                  {s.vars.join(' · ')}
                </p>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block text-sm text-blue-400 hover:underline"
                >
                  Open dashboard →
                </a>
              </li>
            );
          })}
        </ol>

        {clerkReady && (
          <div className="mt-8 rounded-lg border border-green-600/40 bg-green-900/20 p-4">
            <p className="text-green-200">
              Clerk is configured. Continue adding other keys, then:
            </p>
            <Link
              href="/setup"
              className="mt-3 inline-block font-medium text-blue-400 hover:underline"
            >
              Open setup checklist →
            </Link>
            <span className="mx-2 text-slate-500">or</span>
            <Link
              href="/sign-up"
              className="font-medium text-blue-400 hover:underline"
            >
              Sign up →
            </Link>
          </div>
        )}

        <p className="mt-8 text-xs text-slate-500">
          File path: AI-Insights-master\.env.local — restart dev server after
          every change (Ctrl+C, then npm run dev).
        </p>
      </div>
    </main>
  );
}
