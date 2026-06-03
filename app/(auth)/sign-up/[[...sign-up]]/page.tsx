'use client';

import { SignUp } from '@clerk/nextjs';

export default function SignUpPage() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center gap-4 bg-dark-2 px-4 py-8">
      <div className="max-w-md rounded-lg border border-amber-600/40 bg-amber-900/20 p-4 text-sm text-amber-100">
        <p className="font-medium">If sign-up spins for 1+ minute:</p>
        <ol className="mt-2 list-decimal list-inside space-y-1 text-amber-200/90">
          <li>
            Clear cookies: DevTools (F12) → Application → Cookies → delete all
            for localhost
          </li>
          <li>Hard refresh: Ctrl+Shift+R</li>
          <li>
            Clerk Dashboard → User &amp; Authentication → Attack protection →
            turn OFF bot protection for dev
          </li>
        </ol>
      </div>

      <SignUp
        routing="hash"
        signInUrl="/sign-in"
      />

      <p className="max-w-md text-center text-xs text-slate-500">
        Already have an account?{' '}
        <a href="/sign-in" className="text-blue-400 underline">
          Sign in
        </a>
      </p>
    </main>
  );
}
