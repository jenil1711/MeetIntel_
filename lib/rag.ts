export interface TranscriptChunk {
  text: string;
  speakerName?: string;
  timestamp?: string;
  index: number;
}

export interface RankedChunk extends TranscriptChunk {
  score: number;
}

const STOP_WORDS = new Set([
  'a', 'an', 'the', 'is', 'are', 'was', 'were', 'what', 'who', 'when',
  'where', 'why', 'how', 'in', 'on', 'at', 'to', 'for', 'of', 'and', 'or',
  'did', 'do', 'does', 'been', 'be', 'about', 'this', 'that', 'it',
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 2 && !STOP_WORDS.has(w));
}

export function chunkTranscripts(
  transcripts: Array<{
    text: string;
    speakerName?: string;
    timestamp?: Date | string;
  }>,
  chunkSize = 4
): TranscriptChunk[] {
  const chunks: TranscriptChunk[] = [];
  for (let i = 0; i < transcripts.length; i += chunkSize) {
    const slice = transcripts.slice(i, i + chunkSize);
    const text = slice.map((t) => t.text).join(' ');
    if (!text.trim()) continue;
    const first = slice[0];
    chunks.push({
      text,
      speakerName: first.speakerName,
      timestamp: first.timestamp
        ? new Date(first.timestamp).toISOString()
        : undefined,
      index: chunks.length,
    });
  }
  return chunks;
}

export function retrieveRelevantChunks(
  question: string,
  transcripts: Array<{
    text: string;
    speakerName?: string;
    timestamp?: Date | string;
  }>,
  topK = 6
): RankedChunk[] {
  const chunks = chunkTranscripts(transcripts);
  const queryTokens = tokenize(question);
  if (queryTokens.length === 0) return chunks.slice(0, topK).map((c) => ({ ...c, score: 0 }));

  const ranked = chunks
    .map((chunk) => {
      const chunkTokens = tokenize(chunk.text);
      const chunkSet = new Set(chunkTokens);
      let score = 0;
      for (const token of queryTokens) {
        if (chunkSet.has(token)) score += 1;
      }
      return { ...chunk, score };
    })
    .filter((c) => c.score > 0)
    .sort((a, b) => b.score - a.score);

  if (ranked.length === 0) {
    return chunks.slice(-topK).map((c) => ({ ...c, score: 0 }));
  }

  return ranked.slice(0, topK);
}

export function formatChunksForPrompt(chunks: RankedChunk[]): string {
  return chunks
    .map((c, i) => {
      const time = c.timestamp
        ? new Date(c.timestamp).toLocaleTimeString()
        : 'unknown time';
      const speaker = c.speakerName || 'Speaker';
      return `[Source ${i + 1} | ${speaker} @ ${time}]\n${c.text}`;
    })
    .join('\n\n');
}

export function formatCitations(chunks: RankedChunk[]): string {
  if (chunks.length === 0) return '';
  const lines = chunks.map((c, i) => {
    const time = c.timestamp
      ? new Date(c.timestamp).toLocaleTimeString()
      : '';
    const speaker = c.speakerName || 'Speaker';
    return `[${i + 1}] ${speaker}${time ? ` (${time})` : ''}: "${c.text.slice(0, 120)}${c.text.length > 120 ? '…' : ''}"`;
  });
  return `\n\n---\n**Sources:**\n${lines.join('\n')}`;
}
