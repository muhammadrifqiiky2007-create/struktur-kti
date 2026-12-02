interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#141413] text-[#D4D1C7] pt-10 pb-24 md:py-10 border-t border-[#2A2A27]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div
            className="text-base font-semibold text-white"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            KTI Informatika
          </div>
          <p className="text-xs text-[#9A9A94] mt-1">
            Proyek Kreatif Menu 08 · Modul Belajar, Structure Checker &amp; Kuis Interaktif (Materi 1–3)
          </p>
        </div>

        <nav className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#D4D1C7]">
          <button
            type="button"
            onClick={() => onNavigate('materi')}
            className="hover:text-white transition-colors whitespace-nowrap py-1 cursor-pointer"
          >
            Materi 1–3
          </button>
          <button
            type="button"
            onClick={() => onNavigate('checker')}
            className="hover:text-white transition-colors whitespace-nowrap py-1 cursor-pointer"
          >
            Structure Checker
          </button>
          <button
            type="button"
            onClick={() => onNavigate('kuis')}
            className="hover:text-white transition-colors whitespace-nowrap py-1 cursor-pointer"
          >
            Kuis Interaktif
          </button>
          <button
            type="button"
            onClick={() => onNavigate('uji-lisan')}
            className="hover:text-white transition-colors whitespace-nowrap py-1 cursor-pointer"
          >
            Uji Lisan (5 Menit)
          </button>
        </nav>
      </div>
    </footer>
  );
}
