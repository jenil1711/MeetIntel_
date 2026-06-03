import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Meeting from '@/lib/models/Meeting';
import Transcript from '@/lib/models/Transcript';
import { isAuthError, requireUserId } from '@/lib/api-auth';

export async function GET(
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
    }).lean();

    if (!meeting) {
      return NextResponse.json({ error: 'Meeting not found' }, { status: 404 });
    }

    const transcripts = await Transcript.find({ meetingId: params.meetingId })
      .sort({ timestamp: 1 })
      .lean();

    return NextResponse.json({ meeting, transcripts });
  } catch (error) {
    console.error('Error fetching meeting:', error);
    return NextResponse.json(
      { error: 'Failed to fetch meeting' },
      { status: 500 }
    );
  }
}
