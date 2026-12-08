const STOP_WORDS = new Set(
  "a an and are as at be but by can could do does for from had has have how i if in into is it its just me my of on or our should so than that the their them then there they this to was we were what when which who why will with would you your".split(
    " "
  )
);

export type Scorecard = {
  words: number;
  wpm: number;
  fillers: { word: string; count: number }[];
  fillerTotal: number;
  topicMatch: number;
  fluency: number;
};

function countPhrase(text: string, phrase: string) {
  const pattern = new RegExp(`\\b${phrase.replace(/\s+/g, "\\s+")}\\b`, "g");
  return text.match(pattern)?.length ?? 0;
}

const clamp = (value: number) => Math.max(0, Math.min(100, Math.round(value)));

/** A rough, transparent score. Every number comes from the transcript and the time spoken. */
export function scoreSpeech(transcript: string, topic: string, seconds: number, fillerWords: string[]): Scorecard {
  const text = transcript.toLowerCase().replace(/[^\p{L}\p{N}\s']/gu, " ");
  const words = text.split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(seconds, 1) / 60;
  const wpm = Math.round(words / minutes);

  const fillers = fillerWords
    .map((word) => ({ word, count: countPhrase(text, word) }))
    .filter((item) => item.count > 0)
    .sort((a, b) => b.count - a.count);
  const fillerTotal = fillers.reduce((sum, item) => sum + item.count, 0);

  // Topic match: how many of the topic's key words (or their stems) you used.
  const keyWords = Array.from(
    new Set(
      topic
        .toLowerCase()
        .replace(/[^\p{L}\s]/gu, " ")
        .split(/\s+/)
        .filter((word) => word.length > 3 && !STOP_WORDS.has(word))
    )
  );
  const stems = keyWords.map((word) => word.slice(0, 5));
  const hits = stems.filter((stem) => text.includes(stem)).length;
  const coverage = stems.length ? hits / stems.length : 0;
  const topicMatch = words < 10 ? clamp(coverage * 40) : clamp(35 + coverage * 65);

  let fluency = 100;
  if (wpm < 110) fluency -= (110 - wpm) * 0.6;
  if (wpm > 170) fluency -= (wpm - 170) * 0.6;
  fluency -= (fillerTotal / minutes) * 4;
  if (words < 30) fluency -= (30 - words) * 1.2;

  return { words, wpm, fillers, fillerTotal, topicMatch, fluency: clamp(fluency) };
}
