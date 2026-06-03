import { GoogleGenerativeAI } from '@google/generative-ai';
import type { MeetingSummaryData } from '@/lib/models/Meeting';

export function buildTranscriptText(
  transcripts: Array<{
    text: string;
    speakerName?: string;
    userName?: string;
    timestamp?: Date | string;
  }>
): string {
  return transcripts
    .map((t, i) => {
      const time = t.timestamp
        ? new Date(t.timestamp).toLocaleTimeString()
        : `[${i + 1}]`;
      const speaker = t.speakerName || t.userName || 'Speaker';
      return `[${time}] ${speaker}: ${t.text}`;
    })
    .join('\n');
}

export async function generateMeetingSummary(
  transcriptText: string
): Promise<MeetingSummaryData> {
  const apiKey =
    process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY;

  if (!apiKey) {
    return {
      summary:
        'AI summary unavailable. Add GEMINI_API_KEY to enable structured summaries.',
      decisions: [],
      actionItems: [],
      risks: [],
      topics: [],
      generatedAt: new Date(),
    };
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

  const prompt = `Analyze this meeting transcript and respond with ONLY valid JSON (no markdown fences):
{
  "summary": "2-4 sentence executive summary",
  "decisions": ["decision 1"],
  "actionItems": [{"task": "...", "owner": "optional name", "due": "optional"}],
  "risks": ["risk or concern"],
  "topics": ["main topic"]
}

Rules: Use only information from the transcript. If a field has no evidence, use an empty array. Be concise.

TRANSCRIPT:
${transcriptText.slice(0, 120000)}`;

  const result = await model.generateContent(prompt);
  const raw = result.response.text().trim();
  const jsonStr = raw.replace(/^```json?\s*/i, '').replace(/```\s*$/i, '');
  const parsed = JSON.parse(jsonStr) as MeetingSummaryData;
  parsed.generatedAt = new Date();
  return parsed;
}
