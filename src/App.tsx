import { useEffect, useState } from 'react';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import InteractiveQuiz from './components/InteractiveQuiz';
import MateriExplorer from './components/MateriExplorer';
import Navbar from './components/Navbar';
import OralDefensePrep from './components/OralDefensePrep';
import StructureChecker from './components/StructureChecker';
import { CHECKER_PRESETS } from './data/checkerRules';
import { DocumentTypeId, MateriId } from './types/academic';

const SECTION_IDS = ['materi', 'checker', 'kuis', 'uji-lisan'];

export default function App() {
  const [activeMateri, setActiveMateri] = useState<MateriId>('materi-1');
  const [activeSection, setActiveSection] = useState<string>('materi');
  const [checkerDocType, setCheckerDocType] = useState<DocumentTypeId>(CHECKER_PRESETS[0].docType);
  const [checkerLines, setCheckerLines] = useState<string[]>([...CHECKER_PRESETS[0].lines]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && SECTION_IDS.includes(entry.target.id)) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-30% 0px -55% 0px' }
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const handleNavigate = (sectionId: string) => {
    if (SECTION_IDS.includes(sectionId)) {
      setActiveSection(sectionId);
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSendToChecker = (docTypeId: string, lines: string[]) => {
    setCheckerDocType(docTypeId as DocumentTypeId);
    setCheckerLines(lines);
    handleNavigate('checker');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F8F6] text-[#141413]">
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main className="flex-1">
        <HeroSection
          onSelectMateri={(id) => setActiveMateri(id)}
          onNavigate={handleNavigate}
        />

        <MateriExplorer
          activeMateri={activeMateri}
          onChangeMateri={setActiveMateri}
          onSendToChecker={handleSendToChecker}
        />

        <StructureChecker
          docType={checkerDocType}
          lines={checkerLines}
          onChangeDocType={setCheckerDocType}
          onChangeLines={setCheckerLines}
        />

        <InteractiveQuiz />

        <OralDefensePrep />
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
