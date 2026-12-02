import { ArrowRight, CheckCircle2, FileSearch } from 'lucide-react';
import { useState } from 'react';
import { MateriId } from '../types/academic';

interface HeroSectionProps {
  onSelectMateri: (id: MateriId) => void;
  onNavigate: (sectionId: string) => void;
}

interface BlueprintPreview {
  id: MateriId;
  tabLabel: string;
  archetypeTitle: string;
  orientation: string;
  items: { code: string; name: string; note: string }[];
  ruleNote: string;
}

const BLUEPRINTS: BlueprintPreview[] = [
  {
    id: 'materi-1',
    tabLabel: 'Materi 1',
    archetypeTitle: 'Proposal Penelitian Ilmiah',
    orientation: 'Rencana riset masa depan sebelum pengambilan data (Bab I–III)',
    items: [
      { code: 'Bab I', name: 'Pendahuluan', note: 'Latar belakang, rumusan, batasan, tujuan, manfaat' },
      { code: 'Bab II', name: 'Tinjauan Pustaka', note: 'State of the art, landasan teori, kerangka pemikiran' },
      { code: 'Bab III', name: 'Metode Penelitian', note: 'Dataset, desain eksperimen, teknik analisis, jadwal' },
      { code: 'Akhir', name: 'Daftar Pustaka', note: 'Rujukan jurnal/prosiding ilmiah (IEEE / APA)' },
    ],
    ruleNote: 'Berhenti pada Metode Penelitian — tidak mencantumkan Pembahasan Hasil maupun Simpulan.',
  },
  {
    id: 'materi-2',
    tabLabel: 'Materi 2',
    archetypeTitle: 'Proposal Bisnis, Proyek & Kegiatan',
    orientation: 'Usulan eksekusi praktis, nilai ekonomi, jadwal, dan RAB',
    items: [
      { code: '01', name: 'Ringkasan & Latar Belakang', note: 'Urgensi pasar, kebutuhan klien, atau tema acara' },
      { code: '02', name: 'Ruang Lingkup & Konsep', note: 'Value proposition / Scope of Work / bentuk acara' },
      { code: '03', name: 'Metodologi / Operasional / Tim', note: 'SDLC Agile, strategi pemasaran, atau rundown & panitia' },
      { code: '04', name: 'Rencana Anggaran Biaya (RAB)', note: 'Proyeksi ROI/BEP, termin proyek, atau rincian dana' },
    ],
    ruleNote: 'Tidak memakai Tinjauan Pustaka akademis; fokus pada kelayakan, lini masa, dan akuntabilitas RAB.',
  },
  {
    id: 'materi-3',
    tabLabel: 'Materi 3',
    archetypeTitle: 'Makalah (Deduktif, Induktif, Campuran)',
    orientation: 'Karya tulis kajian utuh dari pendahuluan hingga penutup',
    items: [
      { code: '00', name: 'Bagian Awal', note: 'Halaman sampul, kata pengantar, daftar isi' },
      { code: 'Bab I', name: 'Pendahuluan', note: 'Latar belakang topik, rumusan masalah, tujuan' },
      { code: 'Bab II', name: 'Pembahasan', note: 'Pola Deduktif (teori dulu), Induktif (fakta dulu), atau Campuran' },
      { code: 'Bab III', name: 'Penutup & Daftar Pustaka', note: 'Simpulan menjawab rumusan masalah + saran + rujukan' },
    ],
    ruleNote: 'Wajib memuat Bab II Pembahasan dan Bab III Penutup (Simpulan dan Saran) sesuai pola penalaran.',
  },
];

const SUMMARY_STATS = [
  { value: '03', label: 'Materi Inti', sub: 'Cakupan proporsional Materi 1–3' },
  { value: '04', label: 'Jenis Proposal', sub: 'Penelitian, Bisnis, Proyek, Kegiatan' },
  { value: '03', label: 'Pola Makalah', sub: 'Deduktif, Induktif & Campuran' },
  { value: '27', label: 'Bank Soal Acak', sub: 'Rotasi soal baru tiap pengulangan' },
];

export default function HeroSection({ onSelectMateri, onNavigate }: HeroSectionProps) {
  const [activeBlueprint, setActiveBlueprint] = useState<MateriId>('materi-1');
  const current = BLUEPRINTS.find((b) => b.id === activeBlueprint) || BLUEPRINTS[0];

  return (
    <section id="top" className="border-b border-[#E5E3DC] bg-[#F9F8F6]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-8 pb-10 sm:pt-14 sm:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-stretch">
          {/* Left Column: Editorial Introduction */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs sm:text-sm font-medium text-[#0F5C4D] mb-3 sm:mb-4">
                Proyek Kreatif Menu 08 · Karya Tulis Ilmiah Mahasiswa Informatika
              </p>

              <h1
                className="text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold tracking-tight text-[#141413] leading-[1.14] mb-4 sm:mb-5"
                style={{ textWrap: 'balance' }}
              >
                Panduan Struktur Proposal dan Makalah untuk Informatika
              </h1>

              <p className="text-sm sm:text-base text-[#4A4A46] leading-[1.7] max-w-xl mb-7">
                Pahami perbedaan mendasar antara <strong className="font-semibold text-[#141413]">Proposal Penelitian</strong>,{' '}
                <strong className="font-semibold text-[#141413]">Proposal Bisnis, Proyek, dan Kegiatan</strong>, serta{' '}
                <strong className="font-semibold text-[#141413]">Makalah Deduktif, Induktif, dan Campuran</strong>. Uji kerangka naskah Anda langsung melalui fitur pemeriksa struktur dan kuis pemahaman.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('checker')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-semibold text-white bg-[#0F5C4D] rounded-lg hover:bg-[#0B463A] active:scale-[0.99] transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5C4D] cursor-pointer"
              >
                <FileSearch className="w-4 h-4" />
                <span>Coba Structure Checker</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('materi')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-semibold text-[#141413] bg-white border border-[#DCDAD2] rounded-lg hover:bg-[#F2F0EB] active:scale-[0.99] transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141413] cursor-pointer"
              >
                <span>Buka Ringkasan Materi 1–3</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Column: Paper Sheet Blueprint Preview (1 elevation level, hairline rules, zero nested boxes) */}
          <div className="lg:col-span-6 flex">
            <div className="w-full bg-white border border-[#E2E0D8] rounded-2xl p-5 sm:p-7 shadow-[0_2px_12px_rgba(20,20,19,0.04)] flex flex-col justify-between">
              <div>
                {/* Segmented Switcher */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-[#ECEAE4]">
                  <span className="text-xs font-semibold text-[#6B6B66]">
                    Ringkasan Kerangka Baku
                  </span>
                  <div className="flex items-center gap-1 p-1 bg-[#F2F0EB] rounded-lg">
                    {BLUEPRINTS.map((bp) => (
                      <button
                        key={bp.id}
                        type="button"
                        onClick={() => setActiveBlueprint(bp.id)}
                        className={`px-3 py-1.5 min-h-[34px] text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          activeBlueprint === bp.id
                            ? 'bg-white text-[#141413] shadow-xs'
                            : 'text-[#52524E] hover:text-[#141413]'
                        }`}
                      >
                        {bp.tabLabel}
                      </button>
                    ))}
                  </div>
                </div>

                <h2 className="text-xl sm:text-2xl font-semibold text-[#141413] mb-1">
                  {current.archetypeTitle}
                </h2>
                <p className="text-xs sm:text-sm text-[#52524E] mb-5">{current.orientation}</p>

                {/* Clean Hairline List instead of nested rounded boxes */}
                <ol className="divide-y divide-[#ECEAE4] border-y border-[#ECEAE4] mb-5">
                  {current.items.map((item) => (
                    <li key={item.code} className="py-3 flex items-start gap-3.5">
                      <span className="font-mono text-xs font-medium text-[#0F5C4D] w-14 shrink-0 pt-0.5 tabular-nums">
                        {item.code}
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-[#141413]">{item.name}</div>
                        <div className="text-xs text-[#52524E] mt-0.5 leading-relaxed">{item.note}</div>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="flex items-start justify-between gap-4 pt-1">
                <div className="flex items-start gap-2 text-xs text-[#3D3D3A] leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-[#0F5C4D] shrink-0 mt-0.5" />
                  <span>{current.ruleNote}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onSelectMateri(current.id);
                    onNavigate('materi');
                  }}
                  className="text-xs font-semibold text-[#0F5C4D] hover:text-[#0B463A] whitespace-nowrap shrink-0 underline underline-offset-4 cursor-pointer min-h-[32px] flex items-center"
                >
                  Pelajari detail
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Unboxed 4-Column Scope Strip Separated by Hairlines (No Card-Grid Clutter) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-6 gap-x-6 mt-10 pt-8 border-t border-[#E5E3DC]">
          {SUMMARY_STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className={`${idx > 0 ? 'lg:border-l lg:border-[#E5E3DC] lg:pl-6' : ''}`}
            >
              <div className="font-mono text-2xl sm:text-3xl font-medium text-[#141413] tabular-nums">
                {stat.value}
              </div>
              <div className="text-sm font-semibold text-[#141413] mt-1">{stat.label}</div>
              <div className="text-xs text-[#6B6B66] mt-0.5">{stat.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
