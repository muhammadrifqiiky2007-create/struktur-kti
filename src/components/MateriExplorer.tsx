import { AlertTriangle, BookOpen, Check, ChevronDown, ChevronRight, Code2, Layers } from 'lucide-react';
import { useEffect, useState } from 'react';
import { MATERI_MODULES } from '../data/materiData';
import { MateriId, StructureNode } from '../types/academic';

interface MateriExplorerProps {
  activeMateri: MateriId;
  onChangeMateri: (id: MateriId) => void;
  onSendToChecker: (docTypeId: string, lines: string[]) => void;
}

const COMPARISON_ROWS = [
  {
    aspek: 'Orientasi Waktu & Tujuan',
    m1: 'Rencana ilmiah masa depan sebelum eksperimen/riset dijalankan.',
    m2: 'Usulan eksekusi praktis (profit bisnis, serah terima sistem, atau kelancaran acara).',
    m3: 'Kajian ilmiah tuntas atas suatu topik berbasis teori dan/atau bukti lapangan.',
  },
  {
    aspek: 'Struktur Bab Inti',
    m1: 'Bab I Pendahuluan -> Bab II Tinjauan Pustaka -> Bab III Metode Penelitian.',
    m2: 'Fleksibel sesuai jenis: Ringkasan Eksekutif / Scope of Work / Rundown, Tim & RAB.',
    m3: 'Bab I Pendahuluan -> Bab II Pembahasan (Deduktif/Induktif/Campuran) -> Bab III Penutup.',
  },
  {
    aspek: 'Keberadaan Simpulan',
    m1: 'Tidak ada (karena riset belum dilaksanakan).',
    m2: 'Tidak ada Simpulan; ditutup dengan Penutup / Harapan Kerja Sama & Pengesahan.',
    m3: 'Wajib ada di Bab III Penutup (Simpulan menjawab Rumusan Masalah + Saran).',
  },
  {
    aspek: 'Istilah Akademik Khas',
    m1: 'State of the Art, Kerangka Pemikiran, Hipotesis, Teknik Analisis Data.',
    m2: 'Value Proposition, Scope of Work, SDLC/Agile, Rundown, Susunan Panitia, RAB.',
    m3: 'Kata Pengantar, Pola Deduktif (Umum->Khusus), Pola Induktif (Fakta->Umum), Campuran.',
  },
];

function NodeDetailContent({ node }: { node: StructureNode }) {
  return (
    <div className="space-y-5">
      <p className="text-sm sm:text-base text-[#333330] leading-[1.7]">{node.description}</p>

      {node.subItems && node.subItems.length > 0 && (
        <div>
          <h5 className="text-xs font-semibold text-[#6B6B66] uppercase tracking-wider mb-2.5">
            Sub-Komponen Wajib
          </h5>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
            {node.subItems.map((sub) => (
              <li key={sub} className="flex items-start gap-2 text-sm text-[#141413]">
                <Check className="w-4 h-4 text-[#0F5C4D] shrink-0 mt-0.5" />
                <span>{sub}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="pt-4 border-t border-[#ECEAE4] space-y-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#0F5C4D] mb-1">
            <Code2 className="w-4 h-4" />
            <span>Contoh Penerapan Konteks Informatika</span>
          </div>
          <p className="text-sm text-[#3D3D3A] leading-relaxed">{node.informaticsExample}</p>
        </div>

        <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-xl p-4">
          <div className="flex items-center gap-2 text-xs font-bold text-[#9A5B06] mb-1">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>PERINGATAN · Kekeliruan Umum yang Harus Dihindari</span>
          </div>
          <p className="text-sm text-[#4A3B19] leading-relaxed">{node.commonMistake}</p>
        </div>
      </div>
    </div>
  );
}

export default function MateriExplorer({
  activeMateri,
  onChangeMateri,
  onSendToChecker,
}: MateriExplorerProps) {
  const currentModule = MATERI_MODULES.find((m) => m.id === activeMateri) || MATERI_MODULES[0];
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [selectedNodeIdx, setSelectedNodeIdx] = useState<number>(0);
  const [showComparison, setShowComparison] = useState(false);

  useEffect(() => {
    setSelectedVariantIdx(0);
    setSelectedNodeIdx(0);
  }, [activeMateri]);

  const currentVariant = currentModule.variants[selectedVariantIdx] || currentModule.variants[0];
  const currentNode = currentVariant.nodes[selectedNodeIdx] || currentVariant.nodes[0];

  const resolveCheckerTarget = (): string => {
    if (currentModule.id === 'materi-1') return 'proposal-penelitian';
    if (currentVariant.id === 'proposal-bisnis') return 'proposal-bisnis';
    if (currentVariant.id === 'proposal-proyek') return 'proposal-proyek';
    if (currentVariant.id === 'proposal-kegiatan') return 'proposal-kegiatan';
    if (currentVariant.id === 'makalah-deduktif') return 'makalah-deduktif';
    if (currentVariant.id === 'makalah-induktif') return 'makalah-induktif';
    return 'makalah-campuran';
  };

  return (
    <section id="materi" className="py-12 sm:py-16 lg:py-20 bg-white border-b border-[#E5E3DC]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#0F5C4D] mb-2">
              Modul Ringkasan Materi 1–3
            </p>
            <h2
              className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141413]"
              style={{ textWrap: 'balance' }}
            >
              Anatomi Struktur Karya Tulis Ilmiah
            </h2>
            <p className="text-sm sm:text-base text-[#52524E] mt-2 leading-relaxed">
              Pilih materi, lalu ketuk bagian kerangka untuk melihat penjelasan akademik, contoh kasus Informatika, dan kekeliruan yang sering terjadi.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowComparison((prev) => !prev)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-medium text-[#141413] bg-[#F9F8F6] border border-[#DCDAD2] rounded-lg hover:bg-[#F0EFEA] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer"
          >
            <Layers className="w-4 h-4 text-[#0F5C4D]" />
            <span>{showComparison ? 'Tutup Perbandingan' : 'Bandingkan Materi 1–3'}</span>
          </button>
        </div>

        {/* Comparison Matrix */}
        {showComparison && (
          <div className="mb-8 border border-[#E2E0D8] rounded-xl overflow-hidden bg-[#F9F8F6]">
            <div className="px-5 py-3.5 border-b border-[#E2E0D8]">
              <h3 className="text-sm font-bold text-[#141413]">
                Matriks Perbandingan Materi 1, 2, dan 3
              </h3>
            </div>
            <div className="overflow-x-auto bg-white">
              <table className="w-full min-w-[680px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E5E3DC] text-xs font-semibold text-[#52524E] bg-[#F9F8F6]">
                    <th className="py-3 px-4 w-44">Aspek Pembeda</th>
                    <th className="py-3 px-4">Materi 1 · Proposal Penelitian</th>
                    <th className="py-3 px-4">Materi 2 · Bisnis / Proyek / Kegiatan</th>
                    <th className="py-3 px-4">Materi 3 · Makalah</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ECEAE4] text-xs sm:text-sm text-[#333330]">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.aspek} className="align-top">
                      <td className="py-3.5 px-4 font-semibold text-[#141413]">{row.aspek}</td>
                      <td className="py-3.5 px-4 leading-relaxed">{row.m1}</td>
                      <td className="py-3.5 px-4 leading-relaxed">{row.m2}</td>
                      <td className="py-3.5 px-4 leading-relaxed">{row.m3}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Horizontal Editorial Tab Bar (Scrollable smoothly on Android) */}
        <div className="border-b border-[#E5E3DC] mb-6 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-6 min-w-max" role="tablist" aria-label="Pilih Materi">
            {MATERI_MODULES.map((mod) => {
              const isActive = mod.id === activeMateri;
              return (
                <button
                  key={mod.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onChangeMateri(mod.id)}
                  className={`py-3 min-h-[44px] text-sm font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'border-[#0F5C4D] text-[#0F5C4D]'
                      : 'border-transparent text-[#6B6B66] hover:text-[#141413]'
                  }`}
                >
                  {mod.numberLabel}: {mod.title.replace('Struktur ', '')}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Unboxed Module Context Header */}
        <div className="pb-6 mb-6 border-b border-[#ECEAE4]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="max-w-3xl">
              <h3 className="text-xl sm:text-2xl font-bold text-[#141413]">{currentModule.title}</h3>
              <p className="text-sm text-[#52524E] mt-1.5 leading-relaxed">
                {currentModule.coreFocus}
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                onSendToChecker(
                  resolveCheckerTarget(),
                  currentVariant.nodes.map((n) =>
                    `${n.code === '00' || n.code === 'Akhir' ? '' : `${n.code} `}${n.title}`.trim()
                  )
                )
              }
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-[#0F5C4D] bg-[#ECFDF5] border border-[#A7F3D0] rounded-lg hover:bg-[#D1FAE5] transition-colors whitespace-nowrap shrink-0 self-start lg:self-center cursor-pointer"
            >
              <span>Uji Kerangka Ini di Checker</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Sub-variant selector (for Materi 2 & 3) */}
          {currentModule.variants.length > 1 && (
            <div className="mt-5 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              {currentModule.variants.map((variant, idx) => (
                <button
                  key={variant.id}
                  type="button"
                  onClick={() => {
                    setSelectedVariantIdx(idx);
                    setSelectedNodeIdx(0);
                  }}
                  className={`px-3.5 py-2 min-h-[40px] text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedVariantIdx === idx
                      ? 'bg-[#141413] text-white'
                      : 'bg-[#F2F0EB] text-[#4A4A46] hover:bg-[#E6E3DC]'
                  }`}
                >
                  {variant.label}
                </button>
              ))}
            </div>
          )}

          {/* Orientation & Key Distinction Summary (No inner cards) */}
          <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm pt-4 border-t border-[#F0EFEA]">
            <div>
              <span className="text-xs font-semibold text-[#6B6B66] block mb-0.5">
                Orientasi Penulisan
              </span>
              <span className="font-medium text-[#141413]">{currentVariant.orientation}</span>
            </div>
            <div>
              <span className="text-xs font-semibold text-[#6B6B66] block mb-0.5">
                Kunci Pembeda Struktur
              </span>
              <span className="text-[#3D3D3A]">{currentVariant.keyDistinction}</span>
            </div>
          </div>
        </div>

        {/* Two-Zone Desktop Split + Inline Mobile Accordion */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Zone: Clean Hairline Outline List */}
          <div className="lg:col-span-5">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-bold text-[#141413]">
                Susunan Kerangka ({currentVariant.nodes.length} Bagian)
              </h4>
              <span className="text-xs text-[#6B6B66] hidden lg:inline">Pilih bagian di bawah</span>
              <span className="text-xs text-[#6B6B66] lg:hidden">Ketuk untuk buka detail</span>
            </div>

            <div className="border-t border-[#E5E3DC] divide-y divide-[#E5E3DC]">
              {currentVariant.nodes.map((node, index) => {
                const isSelected = index === selectedNodeIdx;
                return (
                  <div key={node.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedNodeIdx(index)}
                      aria-expanded={isSelected}
                      className={`w-full text-left py-3.5 px-3 min-h-[56px] transition-colors flex items-start justify-between gap-3 cursor-pointer ${
                        isSelected
                          ? 'bg-[#F4F3EF] text-[#141413]'
                          : 'bg-transparent text-[#3D3D3A] hover:bg-[#F9F8F6]'
                      }`}
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <span
                          className={`font-mono text-xs font-medium px-2 py-0.5 rounded shrink-0 tabular-nums mt-0.5 ${
                            isSelected
                              ? 'bg-[#0F5C4D] text-white'
                              : 'bg-[#F2F0EB] text-[#52524E]'
                          }`}
                        >
                          {node.code}
                        </span>
                        <div className="min-w-0">
                          <div className="text-[11px] font-medium text-[#6B6B66]">{node.phase}</div>
                          <div className="text-sm font-semibold leading-snug mt-0.5">{node.title}</div>
                        </div>
                      </div>
                      <ChevronRight
                        className={`hidden lg:block w-4 h-4 shrink-0 mt-1 transition-transform ${
                          isSelected ? 'text-[#0F5C4D] translate-x-0.5' : 'text-[#9A9A94]'
                        }`}
                      />
                      <ChevronDown
                        className={`lg:hidden w-4 h-4 shrink-0 mt-1 transition-transform ${
                          isSelected ? 'text-[#0F5C4D] rotate-180' : 'text-[#9A9A94]'
                        }`}
                      />
                    </button>

                    {/* Mobile Inline Accordion Detail (Android-first: appears right under tapped item!) */}
                    {isSelected && (
                      <div className="lg:hidden px-3 pb-5 pt-2 bg-[#F9F8F6] border-t border-[#ECEAE4]">
                        <NodeDetailContent node={node} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-5 pt-4 border-t border-[#E5E3DC]">
              <div className="text-xs font-semibold text-[#6B6B66] mb-1">
                Istilah Akademik Wajib Dikuasai
              </div>
              <p className="text-xs text-[#4A4A46] leading-relaxed">
                {currentModule.academicTerms.join(' · ')}
              </p>
            </div>
          </div>

          {/* Right Zone: Open Editorial Reading Sheet (Desktop Only) */}
          <div className="hidden lg:block lg:col-span-7 lg:pl-8 lg:border-l lg:border-[#E5E3DC]">
            <div className="flex items-center gap-2 text-xs text-[#6B6B66] mb-2">
              <BookOpen className="w-3.5 h-3.5 text-[#0F5C4D]" />
              <span>{currentVariant.label}</span>
              <span aria-hidden="true">/</span>
              <span>{currentNode.phase}</span>
              <span aria-hidden="true">/</span>
              <span className="font-mono text-[#141413]">{currentNode.code}</span>
            </div>

            <h4 className="text-2xl font-bold text-[#141413] mb-4" style={{ fontFamily: 'var(--font-display)' }}>
              {currentNode.title}
            </h4>

            <NodeDetailContent node={currentNode} />
          </div>
        </div>
      </div>
    </section>
  );
}
