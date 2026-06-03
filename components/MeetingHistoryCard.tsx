'use client';

import Link from 'next/link';
import { format } from 'date-fns';
import { FileText, Clock } from 'lucide-react';

export interface MeetingListItem {
  meetingId: string;
  title: string;
  status: 'live' | 'ended';
  startedAt: string;
  endedAt?: string;
  transcriptLineCount: number;
  summary?: { summary?: string };
}

const MeetingHistoryCard = ({ meeting }: { meeting: MeetingListItem }) => {
  const started = meeting.startedAt
    ? format(new Date(meeting.startedAt), 'MMM d, yyyy · h:mm a')
    : 'Unknown date';

  return (
    <Link
      href={`/meetings/${meeting.meetingId}`}
      className="flex flex-col gap-3 rounded-xl border border-dark-3 bg-dark-1 p-5 transition hover:border-blue-1"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-2">
          <FileText className="text-blue-1" size={20} />
          <h3 className="text-lg font-semibold text-white">{meeting.title}</h3>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${
            meeting.status === 'live'
              ? 'bg-green-500/20 text-green-400'
              : 'bg-slate-500/20 text-slate-300'
          }`}
        >
          {meeting.status}
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-4 text-sm text-sky-2">
        <span className="flex items-center gap-1">
          <Clock size={14} />
          {started}
        </span>
        <span>{meeting.transcriptLineCount} transcript lines</span>
      </div>
      {meeting.summary?.summary && (
        <p className="line-clamp-2 text-sm text-slate-400">
          {meeting.summary.summary}
        </p>
      )}
    </Link>
  );
};

export default MeetingHistoryCard;
