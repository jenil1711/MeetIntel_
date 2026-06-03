'use client';

import { useCallback, useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { format } from 'date-fns';
import { ArrowLeft, Download, Sparkles } from 'lucide-react';
import Loader from '@/components/Loader';
import QnAChatbot from '@/components/QnAChatbot';
import { Button } from '@/components/ui/button';

interface TranscriptLine {
  text: string;
  speakerName?: string;
  userName?: string;
  timestamp?: string;
}

interface MeetingDetail {
  meetingId: string;
  title: string;
  status: string;
  startedAt: string;
  endedAt?: string;
  transcriptLineCount: number;
  summary?: {
    summary: string;
    decisions: string[];
    actionItems: { task: string; owner?: string; due?: string }[];
    risks: string[];
    topics: string[];
  };
}

const MeetingDetailPage = () => {
  const params = useParams();
  const meetingId = Array.isArray(params.id) ? params.id[0] : params.id;
  const [meeting, setMeeting] = useState<MeetingDetail | null>(null);
  const [transcripts, setTranscripts] = useState<TranscriptLine[]>([]);
  const [loading, setLoading] = useState(true);
  const [summaryLoading, setSummaryLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadMeeting = useCallback(async () => {
    if (!meetingId) return;
    const res = await fetch(`/api/meetings/${encodeURIComponent(meetingId)}`);
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to load meeting');
    setMeeting(data.meeting);
    setTranscripts(data.transcripts || []);
  }, [meetingId]);

  useEffect(() => {
    setLoading(true);
    loadMeeting()
      .catch((e) =>
        setError(e instanceof Error ? e.message : 'Failed to load meeting')
      )
      .finally(() => setLoading(false));
  }, [loadMeeting]);

  const generateSummary = async () => {
    if (!meetingId) return;
    setSummaryLoading(true);
    try {
      const res = await fetch(
        `/api/meetings/${encodeURIComponent(meetingId)}/summary`,
        { method: 'POST' }
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Summary failed');
      await loadMeeting();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Summary generation failed');
    } finally {
      setSummaryLoading(false);
    }
  };

  const exportReport = () => {
    if (!meeting) return;
    const lines = transcripts.map((t) => {
      const who = t.speakerName || t.userName || 'Speaker';
      const when = t.timestamp
        ? format(new Date(t.timestamp), 'HH:mm:ss')
        : '';
      return `[${when}] ${who}: ${t.text}`;
    });
    let body = `# ${meeting.title}\n\n`;
    body += `Date: ${format(new Date(meeting.startedAt), 'PPpp')}\n\n`;
    if (meeting.summary) {
      body += `## Summary\n${meeting.summary.summary}\n\n`;
      if (meeting.summary.decisions?.length) {
        body += `## Decisions\n${meeting.summary.decisions.map((d) => `- ${d}`).join('\n')}\n\n`;
      }
      if (meeting.summary.actionItems?.length) {
        body += `## Action Items\n`;
        meeting.summary.actionItems.forEach((a) => {
          body += `- ${a.task}${a.owner ? ` (${a.owner})` : ''}\n`;
        });
        body += '\n';
      }
    }
    body += `## Transcript\n${lines.join('\n')}\n`;
    const blob = new Blob([body], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${meeting.meetingId}-report.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const qnaTranscripts = transcripts.map((t) => ({
    text: t.text,
    speakerName: t.speakerName || t.userName,
    timestamp: t.timestamp ? new Date(t.timestamp) : new Date(),
    isFinal: true,
    confidence: 1,
    start: 0,
    end: 0,
  }));

  if (loading) return <Loader />;

  if (error || !meeting) {
    return (
      <section className="text-white">
        <Link href="/meetings" className="mb-4 flex items-center gap-2 text-sky-2">
          <ArrowLeft size={16} /> Back
        </Link>
        <p className="text-red-300">{error || 'Meeting not found'}</p>
      </section>
    );
  }

  return (
    <section className="flex size-full flex-col gap-8 text-white">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link href="/meetings" className="mb-2 flex items-center gap-2 text-sky-2">
            <ArrowLeft size={16} /> All meetings
          </Link>
          <h1 className="text-3xl font-bold">{meeting.title}</h1>
          <p className="mt-1 text-sky-2">
            {format(new Date(meeting.startedAt), 'PPpp')} ·{' '}
            {meeting.transcriptLineCount} lines
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            onClick={generateSummary}
            disabled={summaryLoading || transcripts.length === 0}
            className="bg-blue-1"
          >
            <Sparkles size={16} className="mr-2" />
            {summaryLoading ? 'Generating…' : 'Generate AI Summary'}
          </Button>
          <Button variant="outline" onClick={exportReport}>
            <Download size={16} className="mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {!meeting.summary?.summary && transcripts.length > 0 && (
        <div className="rounded-xl border border-amber-600/40 bg-amber-900/20 p-4 text-amber-100">
          Transcript saved ({transcripts.length} lines). Generate an AI summary
          to unlock decisions, action items, and exportable reports.
        </div>
      )}

      {meeting.summary?.summary && (
        <div className="rounded-xl border border-dark-3 bg-dark-1 p-6">
          <h2 className="mb-3 text-xl font-semibold">AI Summary</h2>
          <p className="text-slate-300">{meeting.summary.summary}</p>
          {meeting.summary.topics?.length > 0 && (
            <div className="mt-4">
              <h3 className="font-medium text-sky-1">Topics</h3>
              <ul className="mt-1 list-inside list-disc text-slate-400">
                {meeting.summary.topics.map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ul>
            </div>
          )}
          {meeting.summary.actionItems?.length > 0 && (
            <div className="mt-4">
              <h3 className="font-medium text-sky-1">Action Items</h3>
              <ul className="mt-1 list-inside list-disc text-slate-400">
                {meeting.summary.actionItems.map((a, i) => (
                  <li key={i}>
                    {a.task}
                    {a.owner ? ` — ${a.owner}` : ''}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="max-h-[480px] overflow-y-auto rounded-xl border border-dark-3 bg-dark-1 p-4">
          <h2 className="mb-4 text-lg font-semibold">Transcript</h2>
          {transcripts.length === 0 ? (
            <p className="text-sky-2">No transcript lines stored for this meeting.</p>
          ) : (
            transcripts.map((t, i) => (
              <div key={i} className="mb-3 border-b border-dark-3 pb-3 last:border-0">
                <p className="text-xs text-sky-2">
                  {t.speakerName || t.userName || 'Speaker'}
                  {t.timestamp &&
                    ` · ${format(new Date(t.timestamp), 'HH:mm:ss')}`}
                </p>
                <p className="text-white">{t.text}</p>
              </div>
            ))
          )}
        </div>
        <div>
          <QnAChatbot
            meetingId={meetingId || ''}
            transcriptsOverride={qnaTranscripts}
            embedded
          />
        </div>
      </div>
    </section>
  );
};

export default MeetingDetailPage;
