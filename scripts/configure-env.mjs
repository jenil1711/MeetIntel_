/**
 * Interactive .env.local setup for MeetIntel (Windows / Mac / Linux)
 * Run: node scripts/configure-env.mjs
 */
import { readFileSync, writeFileSync, existsSync } from 'fs';
import { createInterface } from 'readline';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const envPath = join(root, '.env.local');

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
});

const ask = (label) =>
  new Promise((resolve) => {
    rl.question(label, (answer) => resolve(answer.trim()));
  });

function loadEnv() {
  const defaults = `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_STREAM_API_KEY=
STREAM_SECRET_KEY=
DEEPGRAM_API_KEY=
GEMINI_API_KEY=
MONGODB_URI=mongodb://localhost:27017/meetintel
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_BASE_URL=http://localhost:3000
`;
  if (!existsSync(envPath)) return defaults;
  return readFileSync(envPath, 'utf8');
}

function setVar(content, key, value) {
  if (!value) return content;
  const line = `${key}=${value}`;
  const regex = new RegExp(`^${key}=.*$`, 'm');
  if (regex.test(content)) return content.replace(regex, line);
  return content.trimEnd() + '\n' + line + '\n';
}

console.log('\n=== MeetIntel — configure .env.local ===\n');
console.log('Press Enter to skip a step and keep existing value.\n');

let env = loadEnv();

console.log('--- 1. Clerk (you said this is done) ---');
console.log('Dashboard: https://dashboard.clerk.com → API Keys\n');
const clerkPk = await ask('NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY (pk_test_...): ');
const clerkSk = await ask('CLERK_SECRET_KEY (sk_test_...): ');
env = setVar(env, 'NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY', clerkPk);
env = setVar(env, 'CLERK_SECRET_KEY', clerkSk);

console.log('\n--- 2. Stream (video) ---');
console.log('Dashboard: https://dashboard.getstream.io\n');
const streamPk = await ask('NEXT_PUBLIC_STREAM_API_KEY: ');
const streamSk = await ask('STREAM_SECRET_KEY: ');
env = setVar(env, 'NEXT_PUBLIC_STREAM_API_KEY', streamPk);
env = setVar(env, 'STREAM_SECRET_KEY', streamSk);

console.log('\n--- 3. Deepgram (transcription) — optional if using Web Speech ---');
const dg = await ask('DEEPGRAM_API_KEY: ');
env = setVar(env, 'DEEPGRAM_API_KEY', dg);

console.log('\n--- 4. Gemini (AI summary) ---');
const gemini = await ask('GEMINI_API_KEY: ');
env = setVar(env, 'GEMINI_API_KEY', gemini);

console.log('\n--- 5. MongoDB ---');
console.log('Use Atlas URI (recommended) or Enter for localhost default.\n');
const mongo = await ask('MONGODB_URI: ');
if (mongo) env = setVar(env, 'MONGODB_URI', mongo);

writeFileSync(envPath, env.endsWith('\n') ? env : env + '\n');
console.log(`\n✅ Saved ${envPath}`);
console.log('Restart dev server: Ctrl+C then npm run dev\n');
console.log('Open http://localhost:3000/setup to verify.\n');

rl.close();
