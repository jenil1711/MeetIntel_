export type ServiceKey =
  | 'clerk'
  | 'stream'
  | 'deepgram'
  | 'gemini'
  | 'mongodb';

export function getEnvStatus() {
  return {
    clerk: !!(
      process.env.CLERK_SECRET_KEY?.trim() &&
      process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY?.trim()
    ),
    stream: !!(
      process.env.STREAM_SECRET_KEY?.trim() &&
      process.env.NEXT_PUBLIC_STREAM_API_KEY?.trim()
    ),
    deepgram: !!(
      process.env.DEEPGRAM_API_KEY?.trim() ||
      process.env.NEXT_PUBLIC_DEEPGRAM_API_KEY?.trim()
    ),
    gemini: !!(
      process.env.GEMINI_API_KEY?.trim() ||
      process.env.NEXT_PUBLIC_GEMINI_API_KEY?.trim()
    ),
    mongodb: !!process.env.MONGODB_URI?.trim(),
  };
}

export function hasClerkConfigured() {
  return getEnvStatus().clerk;
}
