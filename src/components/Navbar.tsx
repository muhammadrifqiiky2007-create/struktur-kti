import { BookOpen, CheckSquare, FileSearch, Mic } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { id: 'materi', label: 'Materi 1–3', mobileLabel: 'Materi', icon: BookOpen },
  { id: 'checker', label: 'Structure Checker', mobileLabel: 'Checker', icon: FileSearch },
  { id: 'kuis', label: 'Kuis Interaktif', mobileLabel: 'Kuis', icon: CheckSquare },
  { id: 'uji-lisan', label: 'Uji Lisan', mobileLabel: 'Uji Lisan', icon: Mic },
];

export default function Navbar({ activeSection, onNavigate }: NavbarProps) {
  return (
    <>
      <header className="md:sticky md:top-0 z-40 bg-[#F9F8F6]/95 backdrop-blur-md border-b border-[#E5E3DC]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-14 md:h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element Brand Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('top');
            }}
            className="text-lg font-semibold tracking-tight text-[#141413] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F5C4D]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            KTI Informatika
          </a>

          {/* Zone 2: 4 Single-line Editorial Nav Links (Desktop) */}
          <nav
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#52524E]"
            aria-label="Navigasi Utama"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(link.id);
                  }}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F5C4D] ${
                    isActive
                      ? 'text-[#141413] underline decoration-[#0F5C4D] decoration-2'
                      : 'text-[#52524E] hover:text-[#141413] hover:underline decoration-[#C8C5BC]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('checker')}
              className="inline-flex items-center justify-center px-4 py-2 min-h-[40px] text-xs sm:text-sm font-semibold text-white bg-[#0F5C4D] rounded-lg hover:bg-[#0B463A] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5C4D] cursor-pointer"
            >
              Mulai Simulasi
            </button>
          </div>
        </div>
      </header>

      {/* Android / Mobile Fixed Bottom Thumb-Zone Navigation Bar (<= 10% viewport height) */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E5E3DC] grid grid-cols-4 h-16"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
        aria-label="Navigasi Cepat Mobile"
      >
        {NAV_LINKS.map((link) => {
          const Icon = link.icon;
          const isActive = activeSection === link.id;
          return (
            <button
              key={link.id}
              type="button"
              onClick={() => onNavigate(link.id)}
              className={`flex flex-col items-center justify-center gap-1 min-h-[44px] transition-colors cursor-pointer ${
                isActive ? 'text-[#0F5C4D]' : 'text-[#6B6B66] hover:text-[#141413]'
              }`}
            >
              <Icon className="w-5 h-5" strokeWidth={isActive ? 2.25 : 1.75} />
              <span className={`text-[11px] leading-none whitespace-nowrap ${isActive ? 'font-bold' : 'font-medium'}`}>
                {link.mobileLabel}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
