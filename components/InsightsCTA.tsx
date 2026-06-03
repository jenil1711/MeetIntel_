import Link from 'next/link';
import { FileText, Sparkles, ArrowRight } from 'lucide-react';

const InsightsCTA = () => (
  <div className="grid gap-4 md:grid-cols-2">
    <Link
      href="/meetings"
      className="group flex flex-col gap-3 rounded-[20px] border border-dark-3 bg-dark-1 p-6 transition hover:border-blue-1"
    >
      <div className="flex items-center gap-3">
        <div className="rounded-xl bg-blue-1/20 p-3">
          <FileText className="text-blue-1" size={24} />
        </div>
        <div>
          <h3 className="text-xl font-bold text-white">Meeting Insights</h3>
          <p className="text-sm text-sky-2">Transcripts, summaries & Q&A</p>
        </div>
      </div>
      <p className="text-sm text-slate-400">
        Review saved meetings, generate AI summaries, export reports, and ask
        questions with cited sources.
      </p>
      <span className="flex items-center gap-1 text-sm font-medium text-blue-1 group-hover:gap-2 transition-all">
        Open insights hub <ArrowRight size={16} />
      </span>
    </Link>

    <div className="flex flex-col gap-3 rounded-[20px] border border-dark-3 bg-dark-1 p-6">
      <div className="flex items-center gap-3">
        <div className="rounded-xl bg-purple-500/20 p-3">
          <Sparkles className="text-purple-400" size={24} />
        </div>
        <div>
          <h3 className="text-xl font-bold text-white">How it works</h3>
          <p className="text-sm text-sky-2">3 steps after each call</p>
        </div>
      </div>
      <ol className="list-decimal list-inside space-y-2 text-sm text-slate-400">
        <li>Join a meeting and start <strong className="text-white">Live Transcript</strong></li>
        <li>Stop transcription when done — data saves to MongoDB</li>
        <li>Open <strong className="text-white">Insights</strong> → summary → export</li>
      </ol>
    </div>
  </div>
);

export default InsightsCTA;
