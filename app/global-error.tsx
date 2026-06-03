'use client';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: 'system-ui', background: '#1c1f2e', color: '#fff' }}>
        <main
          style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1rem',
            padding: '1.5rem',
          }}
        >
          <h1 style={{ fontSize: '1.5rem' }}>Application error</h1>
          <p style={{ color: '#94a3b8', fontSize: '0.875rem', textAlign: 'center' }}>
            {error.message}
          </p>
          <button
            type="button"
            onClick={() => reset()}
            style={{
              background: '#0e78f9',
              color: '#fff',
              border: 'none',
              padding: '0.5rem 1rem',
              borderRadius: '0.5rem',
              cursor: 'pointer',
            }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
