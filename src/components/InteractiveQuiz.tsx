import { CheckCircle2, ChevronRight, Shuffle, XCircle } from 'lucide-react';
import { useState } from 'react';
import { QUIZ_QUESTIONS } from '../data/quizData';
import { MateriId, QuizQuestion } from '../types/academic';
import { drawQuizRound } from '../utils/quizRandomizer';

type QuizFilter = 'all' | MateriId;

const FILTER_OPTIONS: { id: QuizFilter; label: string }[] = [
  { id: 'all', label: 'Semua Materi (6 Acak)' },
  { id: 'materi-1', label: 'Materi 1 (4 Acak)' },
  { id: 'materi-2', label: 'Materi 2 (4 Acak)' },
  { id: 'materi-3', label: 'Materi 3 (4 Acak)' },
];

interface QuizSessionState {
  filter: QuizFilter;
  roundNumber: number;
  questions: QuizQuestion[];
  seenIds: Set<string>;
  currentIdx: number;
  answers: Record<string, number>;
  finished: boolean;
}

function createInitialSession(filter: QuizFilter = 'all'): QuizSessionState {
  const { questions, nextSeenIds } = drawQuizRound(QUIZ_QUESTIONS, filter, new Set(), new Set());
  return {
    filter,
    roundNumber: 1,
    questions,
    seenIds: nextSeenIds,
    currentIdx: 0,
    answers: {},
    finished: false,
  };
}

export default function InteractiveQuiz() {
  const [session, setSession] = useState<QuizSessionState>(() => createInitialSession('all'));

  const currentQ = session.questions[session.currentIdx];
  const selectedOption = currentQ ? session.answers[currentQ.id] : undefined;
  const isAnswered = selectedOption !== undefined;

  const handleSelectFilter = (nextFilter: QuizFilter) => {
    const lastIds = new Set(session.questions.map((q) => q.id));
    const { questions, nextSeenIds } = drawQuizRound(
      QUIZ_QUESTIONS,
      nextFilter,
      session.seenIds,
      lastIds
    );
    setSession({
      filter: nextFilter,
      roundNumber: 1,
      questions,
      seenIds: nextSeenIds,
      currentIdx: 0,
      answers: {},
      finished: false,
    });
  };

  const handleChooseOption = (optionIdx: number) => {
    if (!currentQ || isAnswered) return;
    setSession((prev) => ({
      ...prev,
      answers: { ...prev.answers, [currentQ.id]: optionIdx },
    }));
  };

  const handleNext = () => {
    setSession((prev) => {
      if (prev.currentIdx + 1 < prev.questions.length) {
        return { ...prev, currentIdx: prev.currentIdx + 1 };
      }
      return { ...prev, finished: true };
    });
  };

  const handleRepeatWithNewRandom = () => {
    const lastIds = new Set(session.questions.map((q) => q.id));
    const { questions, nextSeenIds } = drawQuizRound(
      QUIZ_QUESTIONS,
      session.filter,
      session.seenIds,
      lastIds
    );
    setSession((prev) => ({
      ...prev,
      roundNumber: prev.roundNumber + 1,
      questions,
      seenIds: nextSeenIds,
      currentIdx: 0,
      answers: {},
      finished: false,
    }));
  };

  const totalCorrect = session.questions.filter(
    (q) => session.answers[q.id] === q.correctIndex
  ).length;
  const scorePercent =
    session.questions.length > 0 ? Math.round((totalCorrect / session.questions.length) * 100) : 0;

  return (
    <section id="kuis" className="py-12 sm:py-16 lg:py-20 bg-white border-b border-[#E5E3DC]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
          <div className="max-w-xl">
            <p className="text-xs sm:text-sm font-semibold text-[#0F5C4D] mb-2">
              Evaluasi Pemahaman Kelas · Bank {QUIZ_QUESTIONS.length} Soal
            </p>
            <h2
              className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141413]"
              style={{ textWrap: 'balance' }}
            >
              Kuis Interaktif Materi 1–3
            </h2>
            <p className="text-sm sm:text-base text-[#52524E] mt-2 leading-relaxed">
              Setiap sesi memilih paket soal acak yang proporsional. Saat mengulangi kuis, sistem otomatis mengundi pertanyaan berbeda dari bank soal.
            </p>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            {FILTER_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleSelectFilter(opt.id)}
                className={`px-3.5 py-2 min-h-[40px] text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  session.filter === opt.id
                    ? 'bg-[#141413] text-white'
                    : 'bg-[#F2F0EB] text-[#4A4A46] hover:bg-[#E6E3DC]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {!session.finished && currentQ ? (
          <div className="max-w-3xl bg-[#F9F8F6] border border-[#E2E0D8] rounded-2xl p-5 sm:p-8">
            {/* Progress Bar */}
            <div className="w-full h-1 bg-[#E5E3DC] rounded-full overflow-hidden mb-5">
              <div
                className="h-full bg-[#0F5C4D] transition-all duration-200"
                style={{
                  width: `${((session.currentIdx + 1) / session.questions.length) * 100}%`,
                }}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-[#E5E3DC]">
              <div className="text-xs font-medium text-[#52524E]">
                <span>{currentQ.materiLabel}</span>
                <span aria-hidden="true"> · </span>
                <span className="text-[#0F5C4D] font-semibold">{currentQ.keyTerm}</span>
              </div>
              <div className="font-mono text-xs font-semibold text-[#141413] tabular-nums">
                Putaran #{session.roundNumber} · {session.currentIdx + 1} / {session.questions.length} · Benar: {totalCorrect}
              </div>
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-[#141413] leading-snug mb-6">
              {currentQ.question}
            </h3>

            {/* Options */}
            <div className="space-y-2.5 mb-6">
              {currentQ.options.map((optText, idx) => {
                const isThisSelected = selectedOption === idx;
                const isThisCorrect = idx === currentQ.correctIndex;

                let btnStyle =
                  'bg-white border-[#DCDAD2] text-[#141413] hover:border-[#0F5C4D]';
                if (isAnswered) {
                  if (isThisCorrect) {
                    btnStyle = 'bg-[#ECFDF5] border-[#6EE7B7] text-[#064E3B]';
                  } else if (isThisSelected && !isThisCorrect) {
                    btnStyle = 'bg-[#FEF3F2] border-[#FCA5A5] text-[#7F1D1D]';
                  } else {
                    btnStyle = 'bg-white/60 border-[#E5E3DC] text-[#787872] opacity-75';
                  }
                }

                return (
                  <button
                    key={optText}
                    type="button"
                    disabled={isAnswered}
                    onClick={() => handleChooseOption(idx)}
                    className={`w-full text-left px-4 py-3.5 min-h-[52px] rounded-xl border transition-colors flex items-start justify-between gap-3 ${btnStyle} ${
                      isAnswered ? 'cursor-default' : 'cursor-pointer active:scale-[0.995]'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="font-mono text-xs font-semibold w-6 h-6 rounded-md bg-[#F2F0EB] text-[#141413] flex items-center justify-center shrink-0 mt-0.5">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span className="text-sm sm:text-base leading-relaxed">{optText}</span>
                    </div>

                    {isAnswered && isThisCorrect && (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0D6E48] shrink-0 mt-1">
                        <CheckCircle2 className="w-4 h-4" />
                        <span className="hidden sm:inline">BENAR</span>
                      </span>
                    )}
                    {isAnswered && isThisSelected && !isThisCorrect && (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#B42318] shrink-0 mt-1">
                        <XCircle className="w-4 h-4" />
                        <span className="hidden sm:inline">SALAH</span>
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {isAnswered && (
              <div className="pt-5 border-t border-[#E5E3DC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-sm text-[#333330] leading-relaxed">
                  <strong className="font-bold text-[#141413]">Pembahasan: </strong>
                  {currentQ.explanation}
                </p>

                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-semibold text-white bg-[#0F5C4D] rounded-lg hover:bg-[#0B463A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>
                    {session.currentIdx + 1 < session.questions.length
                      ? 'Soal Berikutnya'
                      : 'Lihat Hasil'}
                  </span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="max-w-3xl bg-[#F9F8F6] border border-[#E2E0D8] rounded-2xl p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-[#E5E3DC]">
              <div>
                <div className="text-xs font-semibold text-[#0F5C4D] mb-1">
                  Hasil Evaluasi · Putaran #{session.roundNumber}
                </div>
                <h3 className="text-2xl font-bold text-[#141413]">
                  Skor Akhir:{' '}
                  <span className="font-mono tabular-nums">
                    {totalCorrect}/{session.questions.length}
                  </span>{' '}
                  ({scorePercent}%)
                </h3>
              </div>

              <button
                type="button"
                onClick={handleRepeatWithNewRandom}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-[#0F5C4D] rounded-lg hover:bg-[#0B463A] active:scale-[0.99] transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Shuffle className="w-4 h-4" />
                <span>Ulangi Kuis (Soal Acak Baru)</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
              {(['materi-1', 'materi-2', 'materi-3'] as MateriId[]).map((mId) => {
                const subset = session.questions.filter((q) => q.materiId === mId);
                if (subset.length === 0) return null;
                const right = subset.filter((q) => session.answers[q.id] === q.correctIndex).length;
                const title =
                  mId === 'materi-1'
                    ? 'Materi 1 · Penelitian'
                    : mId === 'materi-2'
                    ? 'Materi 2 · Bisnis/Proyek'
                    : 'Materi 3 · Makalah';
                return (
                  <div key={mId} className="bg-white border border-[#E2E0D8] rounded-xl p-4">
                    <div className="text-xs font-semibold text-[#6B6B66]">{title}</div>
                    <div className="font-mono text-2xl font-bold text-[#141413] mt-1 tabular-nums">
                      {right}/{subset.length}
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="text-sm text-[#4A4A46] leading-relaxed">
              {scorePercent >= 75
                ? 'Penguasaan konsep dan ketepatan istilah akademik Materi 1–3 sudah kuat. Klik "Ulangi Kuis (Soal Acak Baru)" jika ingin mencoba paket pertanyaan berbeda dari bank soal.'
                : 'Masih ada beberapa poin struktur yang perlu ditinjau ulang. Tekan "Ulangi Kuis (Soal Acak Baru)" untuk berlatih dengan pertanyaan baru yang belum muncul pada putaran ini.'}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
