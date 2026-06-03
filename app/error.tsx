'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-dark-2 px-6 text-white">
      <h1 className="text-2xl font-bold">Something went wrong</h1>
      <p className="max-w-md text-center text-slate-400 text-sm">
        {error.message || 'An unexpected error occurred.'}
      </p>
      <div className="flex gap-4">
        <button
          type="button"
          onClick={() => reset()}
          className="rounded-lg bg-blue-1 px-4 py-2 text-sm font-medium"
        >
          Try again
        </button>
        <Link href="/" className="rounded-lg border border-dark-3 px-4 py-2 text-sm">
          Home
        </Link>
        <Link href="/env-setup" className="rounded-lg border border-dark-3 px-4 py-2 text-sm">
          Setup
        </Link>
      </div>
    </main>
  );
}
