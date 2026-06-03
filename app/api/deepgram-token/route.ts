import { NextResponse } from 'next/server';
import { isAuthError, requireUserId } from '@/lib/api-auth';

export async function GET() {
  const authResult = await requireUserId();
  if (isAuthError(authResult)) return authResult;

  const apiKey =
    process.env.DEEPGRAM_API_KEY || process.env.NEXT_PUBLIC_DEEPGRAM_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: 'Deepgram API key not configured. Set DEEPGRAM_API_KEY in .env.local' },
      { status: 500 }
    );
  }

  return NextResponse.json(
    { apiKey },
    {
      status: 200,
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate',
      },
    }
  );
}
