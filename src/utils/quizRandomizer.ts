import { MateriId, QuizQuestion } from '../types/academic';

export function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function shuffleQuestionOptions(question: QuizQuestion): QuizQuestion {
  const indexed = question.options.map((text, idx) => ({
    text,
    isCorrect: idx === question.correctIndex,
  }));
  const shuffled = shuffleArray(indexed);
  return {
    ...question,
    options: shuffled.map((o) => o.text),
    correctIndex: shuffled.findIndex((o) => o.isCorrect),
  };
}

function pickFromPool(
  pool: QuizQuestion[],
  count: number,
  seenIds: Set<string>,
  lastRoundIds: Set<string>
): { picked: QuizQuestion[]; resetPoolIds: string[] } {
  const unseen = shuffleArray(pool.filter((q) => !seenIds.has(q.id)));

  if (unseen.length >= count) {
    return {
      picked: unseen.slice(0, count),
      resetPoolIds: [],
    };
  }

  // Not enough unseen questions left: take all remaining unseen,
  // then draw the remainder from seen questions (avoiding the immediately preceding round).
  const remainingNeeded = count - unseen.length;
  const fallbackPool = shuffleArray(
    pool.filter((q) => seenIds.has(q.id) && !lastRoundIds.has(q.id))
  );
  const extraFallback = shuffleArray(
    pool.filter((q) => lastRoundIds.has(q.id) && !unseen.some((u) => u.id === q.id))
  );

  const combinedFallback = [...fallbackPool, ...extraFallback].slice(0, remainingNeeded);
  return {
    picked: [...unseen, ...combinedFallback],
    resetPoolIds: pool.map((q) => q.id),
  };
}

export function drawQuizRound(
  allQuestions: QuizQuestion[],
  filter: 'all' | MateriId,
  seenIds: Set<string>,
  lastRoundIds: Set<string>
): {
  questions: QuizQuestion[];
  nextSeenIds: Set<string>;
} {
  const nextSeenIds = new Set(seenIds);
  let drawn: QuizQuestion[] = [];

  if (filter === 'all') {
    const materiOrder: MateriId[] = ['materi-1', 'materi-2', 'materi-3'];
    for (const mId of materiOrder) {
      const pool = allQuestions.filter((q) => q.materiId === mId);
      const { picked, resetPoolIds } = pickFromPool(pool, 2, nextSeenIds, lastRoundIds);
      for (const oldId of resetPoolIds) {
        nextSeenIds.delete(oldId);
      }
      for (const q of picked) {
        nextSeenIds.add(q.id);
      }
      drawn.push(...picked);
    }
    drawn = shuffleArray(drawn);
  } else {
    const pool = allQuestions.filter((q) => q.materiId === filter);
    const { picked, resetPoolIds } = pickFromPool(pool, 4, nextSeenIds, lastRoundIds);
    for (const oldId of resetPoolIds) {
      nextSeenIds.delete(oldId);
    }
    for (const q of picked) {
      nextSeenIds.add(q.id);
    }
    drawn = shuffleArray(picked);
  }

  return {
    questions: drawn.map(shuffleQuestionOptions),
    nextSeenIds,
  };
}
