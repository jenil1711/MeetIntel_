import Loader from '@/components/Loader';

export default function HomeLoading() {
  return (
    <div className="flex flex-col items-center gap-4 py-24 text-white">
      <Loader compact />
      <p className="text-sky-2">Loading MeetIntel…</p>
    </div>
  );
}
