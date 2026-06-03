export const setupServices = [
  {
    id: 'clerk',
    name: 'Clerk (auth)',
    vars: ['NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY', 'CLERK_SECRET_KEY'],
    url: 'https://dashboard.clerk.com/last-active?path=api-keys',
    hint: 'Required to sign in.',
    priority: 1,
    optional: false,
  },
  {
    id: 'mongodb',
    name: 'MongoDB (meeting history)',
    vars: ['MONGODB_URI'],
    url: 'https://www.mongodb.com/cloud/atlas/register',
    hint: 'Atlas free tier recommended. URI must be reachable (not just set).',
    priority: 2,
    optional: false,
  },
  {
    id: 'stream',
    name: 'Stream (video meetings)',
    vars: ['NEXT_PUBLIC_STREAM_API_KEY', 'STREAM_SECRET_KEY'],
    url: 'https://dashboard.getstream.io/',
    hint: 'Create app → copy Key + Secret. Restart dev server after saving.',
    priority: 3,
    optional: false,
  },
  {
    id: 'gemini',
    name: 'Gemini (AI summary & Q&A)',
    vars: ['GEMINI_API_KEY'],
    url: 'https://aistudio.google.com/apikey',
    hint: 'Powers structured summaries and cited Q&A on meeting detail.',
    priority: 4,
    optional: false,
  },
  {
    id: 'deepgram',
    name: 'Deepgram (live transcription)',
    vars: ['DEEPGRAM_API_KEY'],
    url: 'https://console.deepgram.com/project/*/keys',
    hint: 'Optional — use free Web Speech in the transcript panel instead.',
    priority: 5,
    optional: true,
  },
] as const;

export type SetupServiceId = (typeof setupServices)[number]['id'];

export function nextSetupStep(
  configured: Record<string, boolean>,
  mongodbReachable?: boolean
): SetupServiceId | null {
  for (const s of setupServices) {
    if (s.optional) continue;
    if (s.id === 'mongodb') {
      if (!configured.mongodb || mongodbReachable === false) return 'mongodb';
      continue;
    }
    if (!configured[s.id]) return s.id;
  }
  return null;
}
