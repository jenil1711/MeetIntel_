import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Meeting from '@/lib/models/Meeting';
import { isAuthError, requireUserId } from '@/lib/api-auth';

export async function GET() {
  const authResult = await requireUserId();
  if (isAuthError(authResult)) return authResult;
  const { userId } = authResult;

  try {
    await dbConnect();
    const meetings = await Meeting.find({ hostUserId: userId })
      .sort({ startedAt: -1 })
      .limit(50)
      .lean();

    return NextResponse.json({ meetings });
  } catch (error) {
    console.error('Error listing meetings:', error);
    return NextResponse.json(
      { error: 'Failed to list meetings' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  const authResult = await requireUserId();
  if (isAuthError(authResult)) return authResult;
  const { userId } = authResult;

  try {
    const body = await request.json();
    const { meetingId, title, participants, status } = body;

    if (!meetingId) {
      return NextResponse.json(
        { error: 'meetingId is required' },
        { status: 400 }
      );
    }

    await dbConnect();

    const existing = await Meeting.findOne({ meetingId });
    if (existing && existing.hostUserId !== userId) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const meeting = await Meeting.findOneAndUpdate(
      { meetingId },
      {
        $setOnInsert: {
          meetingId,
          hostUserId: userId,
          startedAt: new Date(),
          transcriptLineCount: 0,
        },
        $set: {
          title: title || `Meeting ${meetingId.slice(0, 8)}`,
          participants: participants || [],
          status: status === 'ended' ? 'ended' : 'live',
        },
      },
      { upsert: true, new: true }
    );

    return NextResponse.json({ meeting });
  } catch (error) {
    console.error('Error upserting meeting:', error);
    return NextResponse.json(
      { error: 'Failed to save meeting' },
      { status: 500 }
    );
  }
}
