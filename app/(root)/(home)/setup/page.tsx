'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  XCircle,
  ArrowLeft,
  ExternalLink,
  RefreshCw,
} from 'lucide-react';
import Loader from '@/components/Loader';
import { setupServices, type SetupServiceId } from '@/lib/setup-services';

type HealthResponse = {
  configured: Record<string, boolean>;
  mongodbReachable?: boolean;
  nextStep: SetupServiceId | null;
  demoReady: boolean;
};

const SetupPage = () => {
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(() => {
    setLoading(true);
    fetch('/api/health?deep=1')
      .then((r) => r.json())
      .then((data) =>
        setHealth({
          configured: data.configured,
          mongodbReachable: data.mongodbReachable,
          nextStep: data.nextStep,
          demoReady: data.demoReady,
        })
      )
      .catch(() => setHealth(null))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const configured = health?.configured;
  const nextId = health?.nextStep;

  return (
    <section className="flex size-full max-w-2xl flex-col gap-8 text-white">
      <div>
        <Link href="/" className="mb-4 flex items-center gap-2 text-sky-2">
          <ArrowLeft size={16} /> Home
        </Link>
        <h1 className="text-3xl font-bold">Setup checklist</h1>
        <p className="mt-2 text-sky-2">
          Clerk is done. Finish the steps below for the full demo flow (video →
          transcript → insights → AI summary).
        </p>
        <button
          type="button"
          onClick={load}
          className="mt-3 flex items-center gap-2 text-sm text-blue-400 hover:underline"
        >
          <RefreshCw size={14} /> Refresh status
        </button>
      </div>

      {loading && <Loader />}

      {configured && (
        <>
          {health?.demoReady ? (
            <p className="rounded-lg border border-green-600/40 bg-green-900/20 p-4 text-green-300">
              All required services are configured.{' '}
              <Link href="/" className="font-medium underline">
                Start a new meeting
              </Link>{' '}
              or follow <strong>DEMO_SCRIPT.md</strong> for your portfolio
              video.
            </p>
          ) : nextId ? (
            <p className="rounded-lg border border-amber-600/40 bg-amber-900/20 p-4 text-amber-200">
              <strong>Next:</strong>{' '}
              {setupServices.find((s) => s.id === nextId)?.name}. Add keys to{' '}
              <code className="text-white">.env.local</code>, then run{' '}
              <code className="text-white">npm run dev:clean</code>.
            </p>
          ) : null}

          <ul className="space-y-4">
            {setupServices.map((s) => {
              const envOk = configured[s.id];
              const mongoDown =
                s.id === 'mongodb' &&
                envOk &&
                health?.mongodbReachable === false;
              const ok = envOk && !mongoDown;

              return (
                <li
                  key={s.id}
                  className={`rounded-lg border px-4 py-4 ${
                    s.id === nextId
                      ? 'border-blue-500/50 bg-blue-900/10'
                      : 'border-dark-3 bg-dark-1'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {ok ? (
                      <CheckCircle2 className="shrink-0 text-green-400" size={22} />
                    ) : (
                      <XCircle className="shrink-0 text-red-400" size={22} />
                    )}
                    <div className="min-w-0 flex-1">
                      <span className="font-medium">{s.name}</span>
                      {s.optional && (
                        <span className="ml-2 text-xs text-slate-500">
                          (optional)
                        </span>
                      )}
                      <p className="mt-1 text-sm text-slate-400">{s.hint}</p>
                      {mongoDown && (
                        <p className="mt-1 text-sm text-red-300">
                          URI is set but connection failed. Use MongoDB Atlas or
                          start local MongoDB.
                        </p>
                      )}
                      <p className="mt-2 font-mono text-xs text-sky-2">
                        {s.vars.join(' · ')}
                      </p>
                    </div>
                    <span className="shrink-0 text-sm text-slate-400">
                      {ok ? 'Ready' : mongoDown ? 'Unreachable' : 'Missing'}
                    </span>
                  </div>
                  {!ok && (
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1 text-sm text-blue-400 hover:underline"
                    >
                      Open dashboard <ExternalLink size={14} />
                    </a>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="rounded-lg border border-dark-3 bg-dark-1 p-4 text-sm text-slate-300">
            <p className="font-medium text-white">After each key change</p>
            <ol className="mt-2 list-inside list-decimal space-y-1">
              <li>
                Edit{' '}
                <code className="text-sky-2">AI-Insights-master\.env.local</code>
              </li>
              <li>
                Restart:{' '}
                <code className="text-sky-2">npm run dev:clean</code>
              </li>
              <li>Click Refresh status above</li>
            </ol>
            <p className="mt-3">
              Or run{' '}
              <code className="text-sky-2">npm run configure-env</code> in
              PowerShell. Full guide:{' '}
              <Link href="/env-setup" className="text-blue-400 underline">
                env-setup
              </Link>
              ,{' '}
              <span className="text-slate-400">LOCAL_SETUP.md</span>.
            </p>
          </div>
        </>
      )}
    </section>
  );
};

export default SetupPage;
