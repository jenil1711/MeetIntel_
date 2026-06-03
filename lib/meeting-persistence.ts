export interface PersistedTranscriptLine {
  text: string;
  confidence: number;
  start: number;
  end: number;
  isFinal: boolean;
  speakerId?: string;
  speakerName?: string;
  timestamp?: string;
}

export async function ensureMeetingSession(
  meetingId: string,
  payload: {
    title?: string;
    participants?: string[];
  }
): Promise<void> {
  await fetch('/api/meetings', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      meetingId,
      title: payload.title,
      participants: payload.participants,
      status: 'live',
    }),
  });
}

export async function persistTranscriptLine(
  meetingId: string,
  line: PersistedTranscriptLine
): Promise<void> {
  await fetch(`/api/meetings/${encodeURIComponent(meetingId)}/transcripts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ line }),
  });
}

export async function finalizeMeetingSession(meetingId: string): Promise<void> {
  await fetch(`/api/meetings/${encodeURIComponent(meetingId)}/finalize`, {
    method: 'POST',
  });
}
