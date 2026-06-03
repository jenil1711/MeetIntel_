import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Meeting from '@/lib/models/Meeting';
import Transcript from '@/lib/models/Transcript';
import { isAuthError, requireUserId } from '@/lib/api-auth';
import { buildTranscriptText, generateMeetingSummary } from '@/lib/meeting-summary';

export async function POST(
  _request: NextRequest,
  { params }: { params: { meetingId: string } }
) {
  const authResult = await requireUserId();
  if (isAuthError(authResult)) return authResult;
  const { userId } = authResult;

  try {
    await dbConnect();

    const meeting = await Meeting.findOne({
      meetingId: params.meetingId,
      hostUserId: userId,
    });

    if (!meeting) {
      return NextResponse.json({ error: 'Meeting not found' }, { status: 404 });
    }

    const transcripts = await Transcript.find({
      meetingId: params.meetingId,
    })
      .sort({ timestamp: 1 })
      .lean();

    if (transcripts.length === 0) {
      return NextResponse.json(
        { error: 'No transcript lines to summarize' },
        { status: 400 }
      );
    }

    const transcriptText = buildTranscriptText(
      transcripts.map((t) => ({
        text: String(t.text),
        speakerName: t.speakerName || t.userName,
        timestamp: t.timestamp,
      }))
    );
    const summary = await generateMeetingSummary(transcriptText);

    meeting.summary = summary;
    await meeting.save();

    return NextResponse.json({ summary });
  } catch (error) {
    console.error('Summary generation error:', error);
    return NextResponse.json(
      { error: 'Failed to generate summary' },
      { status: 500 }
    );
  }
}
