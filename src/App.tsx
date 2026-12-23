import { useCallback, useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import type { EncounterId, GuideContent, LangCode, UiStrings } from './types';
import {
  getFallbackEnContent,
  getFallbackEnUi,
  getInitialLang,
  loadLocaleBundle,
  persistLang,
} from './i18n';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { OverviewSection } from './components/OverviewSection';
import { EncounterSection } from './components/EncounterSection';
import { SearchModal } from './components/SearchModal';
import { Lightbox } from './components/Lightbox';
import { Footer } from './components/Footer';

const SECTION_IDS = ['overview', 'agraios', 'epoptes', 'iatros', 'koregos'];

export default function App() {
  const [lang, setLang] = useState<LangCode>(() => getInitialLang());
  const [content, setContent] = useState<GuideContent | null>(() => getFallbackEnContent());
  const [ui, setUi] = useState<UiStrings>(() => getFallbackEnUi());
  const [encounterOrder, setEncounterOrder] = useState<EncounterId[]>([
    'agraios',
    'epoptes',
    'iatros',
  ]);
  const [activeSection, setActiveSection] = useState<string>('overview');
  const [progress, setProgress] = useState<number>(0);
  const [showTopBtn, setShowTopBtn] = useState<boolean>(false);
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [lightbox, setLightbox] = useState<{ src: string | null; caption?: string }>({
    src: null,
  });

  // Load locale bundle when lang changes
  useEffect(() => {
    let cancelled = false;
    persistLang(lang);
    loadLocaleBundle(lang).then((bundle) => {
      if (cancelled) return;
      if (bundle.content) setContent(bundle.content);
      setUi(bundle.ui);
      if (bundle.content?.meta?.title) {
        document.title = bundle.content.meta.title;
      }
    });
    return () => {
      cancelled = true;
    };
  }, [lang]);

  // Global Ctrl+K / Cmd+K search shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Scrollspy & reading progress hairline
  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
      setShowTopBtn(scrollTop > 700);

      let current = 'overview';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 180) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleOpenLightbox = useCallback((src: string, caption?: string) => {
    setLightbox({ src, caption });
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setLightbox({ src: null });
  }, []);

  if (!content) {
    return (
      <div className="min-h-screen bg-[#0B0A0C] text-[#F3EDE2] flex items-center justify-center p-6">
        <div className="max-w-md text-center rounded-2xl border border-[#D9AE62]/25 bg-[#131115] p-8">
          <div className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#D9AE62] mb-2">
            {ui.brandShort} · {ui.brandTag}
          </div>
          <h1 className="font-display text-2xl font-bold mb-2">{ui.loadingTitle}</h1>
          <p className="text-sm text-[#B2A796]">{ui.loadingBody}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B0A0C] text-[#F3EDE2] flex flex-col">
      <Navbar
        ui={ui}
        lang={lang}
        onChangeLang={setLang}
        activeSection={activeSection}
        progress={progress}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main className="flex-1">
        <Hero content={content} ui={ui} />

        <OverviewSection
          content={content}
          ui={ui}
          encounterOrder={encounterOrder}
          onChangeOrder={setEncounterOrder}
          onOpenLightbox={handleOpenLightbox}
        />

        {content.encounters.map((encounter, idx) => (
          <EncounterSection
            key={encounter.id}
            encounter={encounter}
            ui={ui}
            altBg={idx % 2 === 1}
            encounterOrder={encounterOrder}
            memoriesBySource={content.overview.fadingMemories.memoriesBySource}
            onOpenLightbox={handleOpenLightbox}
          />
        ))}
      </main>

      <Footer
        content={content}
        ui={ui}
        lang={lang}
        onChangeLang={setLang}
      />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        content={content}
        ui={ui}
      />

      <Lightbox
        src={lightbox.src}
        caption={lightbox.caption}
        ui={ui}
        onClose={handleCloseLightbox}
      />

      {/* Floating Back-to-Top button for long raid chapters */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label={ui.footer.backToTop}
        title={ui.footer.backToTop}
        className={`fixed bottom-5 right-5 z-30 inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#D9AE62]/40 bg-[#131115]/90 backdrop-blur-md text-[#F0CF8E] shadow-lg hover:border-[#F0CF8E] hover:bg-[#1A171C] transition-all cursor-pointer ${
          showTopBtn
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        <ArrowUp className="w-4 h-4" />
      </button>
    </div>
  );
}
