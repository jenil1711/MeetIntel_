import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Meeting from '@/lib/models/Meeting';
import Transcript from '@/lib/models/Transcript';
import { isAuthError, requireUserId } from '@/lib/api-auth';

export async function POST(
  request: NextRequest,
  { params }: { params: { meetingId: string } }
) {
  const authResult = await requireUserId();
  if (isAuthError(authResult)) return authResult;
  const { userId } = authResult;

  try {
    const { line } = await request.json();
    if (!line?.text) {
      return NextResponse.json({ error: 'Invalid transcript line' }, { status: 400 });
    }

    await dbConnect();

    const meeting = await Meeting.findOne({
      meetingId: params.meetingId,
      hostUserId: userId,
    });

    if (!meeting) {
      return NextResponse.json({ error: 'Meeting not found' }, { status: 404 });
    }

    const speakerName =
      line.speakerName || line.userName || 'Speaker';
    const speakerId = line.speakerId || userId;

    await Transcript.create({
      meetingId: params.meetingId,
      userId: speakerId,
      userName: speakerName,
      text: line.text,
      confidence: line.confidence ?? 0.8,
      start: line.start ?? 0,
      end: line.end ?? 0,
      isFinal: line.isFinal ?? true,
      timestamp: line.timestamp ? new Date(line.timestamp) : new Date(),
      speakerId,
      speakerName,
    });

    await Meeting.updateOne(
      { meetingId: params.meetingId },
      { $inc: { transcriptLineCount: 1 } }
    );

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Error saving transcript line:', error);
    return NextResponse.json(
      { error: 'Failed to save transcript' },
      { status: 500 }
    );
  }
}
