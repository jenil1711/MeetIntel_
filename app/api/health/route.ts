import { NextResponse } from 'next/server';
import { getEnvStatus } from '@/lib/env-config';
import { nextSetupStep } from '@/lib/setup-services';
import dbConnect from '@/lib/mongodb';

export async function GET(request: Request) {
  const configured = getEnvStatus();
  const deep = new URL(request.url).searchParams.get('deep') === '1';

  let mongodbReachable: boolean | undefined;
  if (deep && configured.mongodb) {
    const timeoutMs = 4000;
    try {
      await Promise.race([
        dbConnect(),
        new Promise<never>((_, reject) =>
          setTimeout(() => reject(new Error('timeout')), timeoutMs)
        ),
      ]);
      mongodbReachable = true;
    } catch {
      mongodbReachable = false;
    }
  }

  const requiredReady =
    configured.clerk &&
    configured.stream &&
    configured.gemini &&
    configured.mongodb &&
    (mongodbReachable === undefined || mongodbReachable);

  return NextResponse.json({
    status: 'ok',
    service: 'meetintel',
    configured,
    mongodbReachable,
    nextStep: nextSetupStep(configured, mongodbReachable),
    ready: configured.clerk,
    demoReady: requiredReady,
  });
}
