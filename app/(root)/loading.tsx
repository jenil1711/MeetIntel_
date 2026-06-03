import Loader from '@/components/Loader';

export default function RootLoading() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-white">
      <Loader compact />
      <p className="text-sky-2">Loading…</p>
    </div>
  );
}
