import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Meeting from '@/lib/models/Meeting';
import { isAuthError, requireUserId } from '@/lib/api-auth';

export async function POST(
  _request: NextRequest,
  { params }: { params: { meetingId: string } }
) {
  const authResult = await requireUserId();
  if (isAuthError(authResult)) return authResult;
  const { userId } = authResult;

  try {
    await dbConnect();

    const meeting = await Meeting.findOneAndUpdate(
      { meetingId: params.meetingId, hostUserId: userId },
      {
        $set: {
          status: 'ended',
          endedAt: new Date(),
        },
      },
      { new: true }
    );

    if (!meeting) {
      return NextResponse.json({ error: 'Meeting not found' }, { status: 404 });
    }

    return NextResponse.json({ meeting });
  } catch (error) {
    console.error('Error finalizing meeting:', error);
    return NextResponse.json(
      { error: 'Failed to finalize meeting' },
      { status: 500 }
    );
  }
}
