'use client';

import { useEffect, useState } from 'react';
import MeetingHistoryCard, {
  MeetingListItem,
} from '@/components/MeetingHistoryCard';
import Loader from '@/components/Loader';

const MeetingsPage = () => {
  const [meetings, setMeetings] = useState<MeetingListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch('/api/meetings');
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to load meetings');
        setMeetings(data.meetings || []);
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to load meetings');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <section className="flex size-full flex-col gap-8 text-white">
      <div>
        <h1 className="text-3xl font-bold">Meeting Intelligence</h1>
        <p className="mt-2 text-sky-2">
          Transcripts and AI summaries from your recorded sessions.
        </p>
      </div>

      {loading && <Loader />}
      {error && (
        <p className="rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-red-300">
          {error}. Ensure MONGODB_URI is set in .env.local and MongoDB is running.
        </p>
      )}
      {!loading && !error && meetings.length === 0 && (
        <p className="text-sky-2">
          No meetings saved yet. Join a call, start live transcription, then end
          the session to see it here.
        </p>
      )}
      <div className="grid gap-4">
        {meetings.map((m) => (
          <MeetingHistoryCard key={m.meetingId} meeting={m} />
        ))}
      </div>
    </section>
  );
};

export default MeetingsPage;
