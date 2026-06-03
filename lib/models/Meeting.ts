import mongoose from 'mongoose';

export interface ActionItemSummary {
  task: string;
  owner?: string;
  due?: string;
}

export interface MeetingSummaryData {
  summary: string;
  decisions: string[];
  actionItems: ActionItemSummary[];
  risks: string[];
  topics: string[];
  generatedAt?: Date;
}

export interface IMeeting {
  meetingId: string;
  hostUserId: string;
  title: string;
  status: 'live' | 'ended';
  participants: string[];
  startedAt: Date;
  endedAt?: Date;
  summary?: MeetingSummaryData;
  transcriptLineCount: number;
}

const MeetingSchema = new mongoose.Schema({
  meetingId: { type: String, required: true, unique: true, index: true },
  hostUserId: { type: String, required: true, index: true },
  title: { type: String, required: true },
  status: { type: String, enum: ['live', 'ended'], default: 'live' },
  participants: [{ type: String }],
  startedAt: { type: Date, default: Date.now },
  endedAt: { type: Date },
  summary: { type: mongoose.Schema.Types.Mixed },
  transcriptLineCount: { type: Number, default: 0 },
}, { timestamps: true });

// Mongoose model typing can exceed TS complexity limits in strict Next builds
const Meeting =
  mongoose.models.Meeting ||
  mongoose.model<IMeeting>('Meeting', MeetingSchema);

export default Meeting;
