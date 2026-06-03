import Link from 'next/link';

const StreamSetupBanner = () => (
  <section className="rounded-xl border border-amber-600/40 bg-amber-900/20 p-6 text-white">
    <h2 className="text-xl font-bold">Video meetings need Stream API keys</h2>
    <p className="mt-2 text-slate-300">
      Your account is ready. Add Stream keys to{' '}
      <code className="text-amber-200">.env.local</code>, then restart{' '}
      <code className="text-amber-200">npm run dev</code>.
    </p>
    <p className="mt-2 text-sm text-slate-400">
      Free keys at{' '}
      <a
        href="https://getstream.io"
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-400 underline"
      >
        getstream.io
      </a>{' '}
      → create app → copy Key + Secret.
    </p>
    <a
      href="/env-setup"
      className="mt-4 inline-block rounded-lg bg-blue-1 px-4 py-2 text-sm font-medium"
    >
      Open setup guide
    </a>
    <p className="mt-4 text-sm text-sky-2">
      Meanwhile:{' '}
      <Link href="/meetings" className="underline">
        Meeting Insights
      </Link>{' '}
      ·{' '}
      <Link href="/setup" className="underline">
        Setup checklist
      </Link>
    </p>
  </section>
);

export default StreamSetupBanner;
