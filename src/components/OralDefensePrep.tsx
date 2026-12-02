import { Check, ChevronDown, ChevronUp, Pause, Play, RotateCcw } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ORAL_DEFENSE_QUESTIONS } from '../data/quizData';

export default function OralDefensePrep() {
  const [openQuestionId, setOpenQuestionId] = useState<string>(ORAL_DEFENSE_QUESTIONS[0].id);
  const [secondsLeft, setSecondsLeft] = useState(300);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isRunning]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  return (
    <section id="uji-lisan" className="py-12 sm:py-16 lg:py-20 bg-[#F9F8F6]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Criteria + 5-Minute Presentation Timer */}
          <div className="lg:col-span-5">
            <p className="text-xs sm:text-sm font-semibold text-[#0F5C4D] mb-2">
              Kriteria Wajib No. 3 · Persiapan Presentasi
            </p>
            <h2
              className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141413] mb-3"
              style={{ textWrap: 'balance' }}
            >
              Pertanggungjawaban Lisan (5 Menit)
            </h2>
            <p className="text-sm sm:text-base text-[#52524E] leading-relaxed mb-6">
              Setelah mempresentasikan karya di kelas, setiap penyaji menjawab 1–2 pertanyaan konfirmasi dari dosen maupun audiens untuk membuktikan penguasaan isi materi.
            </p>

            {/* Clean Timer Sheet */}
            <div className="bg-white border border-[#E2E0D8] rounded-2xl p-5 sm:p-6">
              <div className="text-xs font-semibold text-[#6B6B66] uppercase tracking-wider">
                Pewaktu Sesi Tanya Jawab
              </div>
              <div className="font-mono text-4xl font-semibold text-[#141413] tabular-nums my-3">
                {mins}:{secs}
              </div>
              <p className="text-xs text-[#52524E] mb-4">
                {secondsLeft === 0
                  ? 'Waktu 5 menit sesi pertanggungjawaban selesai.'
                  : 'Jalankan pewaktu saat simulasi tanya jawab bersama dosen dan teman kelas.'}
              </p>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsRunning((prev) => !prev)}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-[#0F5C4D] rounded-lg hover:bg-[#0B463A] transition-colors whitespace-nowrap cursor-pointer"
                >
                  {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  <span>{isRunning ? 'Jeda' : 'Mulai Timer'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsRunning(false);
                    setSecondsLeft(300);
                  }}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] text-sm font-medium text-[#141413] bg-[#F9F8F6] border border-[#DCDAD2] rounded-lg hover:bg-[#ECEAE4] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Reset 05:00</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Hairline Q&A Accordion */}
          <div className="lg:col-span-7 border-t border-[#E5E3DC] divide-y divide-[#E5E3DC]">
            {ORAL_DEFENSE_QUESTIONS.map((item, idx) => {
              const isOpen = openQuestionId === item.id;
              return (
                <div key={item.id} className="bg-transparent">
                  <button
                    type="button"
                    onClick={() => setOpenQuestionId(isOpen ? '' : item.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left py-4 px-2 sm:px-3 min-h-[60px] flex items-start justify-between gap-4 hover:bg-white/70 transition-colors cursor-pointer"
                  >
                    <div>
                      <div className="text-xs font-medium text-[#6B6B66] mb-1">
                        <span>Pertanyaan {idx + 1}</span>
                        <span aria-hidden="true"> · </span>
                        <span className="text-[#0F5C4D]">{item.materiLabel}</span>
                      </div>
                      <div className="text-sm sm:text-base font-bold text-[#141413] leading-snug">
                        {item.question}
                      </div>
                    </div>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-[#52524E] shrink-0 mt-1" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-[#52524E] shrink-0 mt-1" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-3 sm:px-4 pb-5 pt-3 bg-white border-t border-[#ECEAE4] rounded-b-xl mb-2">
                      <p className="text-xs text-[#6B6B66] mb-3">{item.contextHint}</p>

                      <div className="text-xs font-bold text-[#141413] uppercase tracking-wider mb-2">
                        Poin Jawaban Disarankan
                      </div>
                      <ul className="space-y-2 mb-4">
                        {item.talkingPoints.map((pt) => (
                          <li key={pt} className="flex items-start gap-2.5 text-sm text-[#333330] leading-relaxed">
                            <Check className="w-4 h-4 text-[#0F5C4D] shrink-0 mt-0.5" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="pt-3 border-t border-[#ECEAE4] text-xs text-[#52524E]">
                        <span className="font-semibold text-[#141413]">Istilah Wajib: </span>
                        {item.mandatoryTerms.join(' · ')}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
