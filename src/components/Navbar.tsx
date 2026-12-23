import { useEffect, useRef, useState } from 'react';
import { Search, Globe, ChevronDown, Menu, X } from 'lucide-react';
import type { LangCode, UiStrings } from '../types';
import { LANG_LIST } from '../i18n';

interface Props {
  ui: UiStrings;
  lang: LangCode;
  onChangeLang: (lang: LangCode) => void;
  activeSection: string;
  progress: number;
  onOpenSearch: () => void;
}

const NAV_IDS = ['overview', 'agraios', 'epoptes', 'iatros', 'koregos'] as const;

export function Navbar({
  ui,
  lang,
  onChangeLang,
  activeSection,
  progress,
  onOpenSearch,
}: Props) {
  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const currentLangObj = LANG_LIST.find((l) => l.code === lang) ?? LANG_LIST[0];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#D9AE62]/15 bg-[#0B0A0C]/85 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Brand Mark */}
        <a
          href="#top"
          className="flex items-center gap-2.5 shrink-0 group focus:outline-none"
        >
          <div className="w-9 h-9 rounded-lg border border-[#D9AE62]/45 bg-[#1A171C] flex items-center justify-center group-hover:border-[#F0CF8E] transition-colors">
            <img
              src="./art/destiny-raid-icon.svg"
              alt="Destiny 2 Raid"
              className="w-6 h-6 object-contain"
            />
          </div>
          <div className="leading-none min-w-0">
            <div className="font-display text-sm font-bold tracking-tight text-[#F3EDE2] truncate max-w-[165px] sm:max-w-[230px] lg:max-w-none">
              {ui.brandShort}
            </div>
            <div className="font-mono-tech text-[9px] uppercase tracking-[0.18em] text-[#D9AE62] truncate">
              {ui.brandTag}
            </div>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-1" aria-label={ui.nav.ariaNav}>
          {NAV_IDS.map((id) => {
            const active = activeSection === id;
            return (
              <a
                key={id}
                href={`#${id}`}
                aria-current={active ? 'location' : undefined}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium tracking-wide transition-all ${
                  active
                    ? 'bg-[#D9AE62]/15 text-[#F0CF8E] border border-[#D9AE62]/35'
                    : 'text-[#B2A796] hover:text-[#F3EDE2] hover:bg-[#1A171C] border border-transparent'
                }`}
              >
                {ui.nav[id]}
              </a>
            );
          })}
        </nav>

        {/* Actions: Search + Language + Mobile Menu */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={onOpenSearch}
            className="inline-flex items-center gap-2 rounded-lg border border-[#D9AE62]/20 bg-[#1A171C] px-2.5 sm:px-3 py-1.5 text-xs text-[#B2A796] hover:text-[#F3EDE2] hover:border-[#D9AE62]/50 transition-colors cursor-pointer"
            aria-label={ui.nav.search}
          >
            <Search className="w-3.5 h-3.5 text-[#D9AE62]" />
            <span className="hidden sm:inline">{ui.nav.search}</span>
            <kbd className="hidden lg:inline-block rounded bg-[#0B0A0C] border border-[#D9AE62]/20 px-1.5 py-0.5 font-mono-tech text-[10px] text-[#7E7467]">
              {ui.nav.searchShortcut}
            </kbd>
          </button>

          {/* Language Switcher */}
          <div className="relative" ref={langRef}>
            <button
              onClick={() => setLangOpen((o) => !o)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#D9AE62]/25 bg-[#1A171C] px-2.5 py-1.5 text-xs font-mono-tech font-medium text-[#F3EDE2] hover:border-[#D9AE62]/60 transition-colors cursor-pointer"
              aria-haspopup="listbox"
              aria-expanded={langOpen}
              aria-label={ui.nav.ariaLanguage}
            >
              <Globe className="w-3.5 h-3.5 text-[#D9AE62]" />
              <span>{currentLangObj.short}</span>
              <ChevronDown className={`w-3 h-3 text-[#7E7467] transition-transform ${langOpen ? 'rotate-180' : ''}`} />
            </button>

            {langOpen && (
              <div
                role="listbox"
                className="absolute right-0 mt-2 w-40 rounded-xl border border-[#D9AE62]/25 bg-[#131115] p-1 shadow-2xl shadow-black/70 z-50"
              >
                {LANG_LIST.map((item) => {
                  const selected = item.code === lang;
                  return (
                    <button
                      key={item.code}
                      role="option"
                      aria-selected={selected}
                      onClick={() => {
                        onChangeLang(item.code);
                        setLangOpen(false);
                      }}
                      className={`w-full flex items-center justify-between rounded-lg px-3 py-2 text-xs transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#D9AE62]/18 text-[#F0CF8E] font-semibold'
                          : 'text-[#B2A796] hover:bg-[#1A171C] hover:text-[#F3EDE2]'
                      }`}
                    >
                      <span>{item.native}</span>
                      <span className="font-mono-tech text-[10px] opacity-80">{item.short}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Mobile Drawer Toggle */}
          <button
            onClick={() => setMobileOpen((o) => !o)}
            className="md:hidden inline-flex items-center justify-center rounded-lg border border-[#D9AE62]/20 bg-[#1A171C] p-1.5 text-[#F3EDE2] cursor-pointer"
            aria-label={ui.nav.ariaToggleMenu}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Nav */}
      {mobileOpen && (
        <nav className="md:hidden border-t border-[#D9AE62]/15 bg-[#0B0A0C]/95 px-4 py-3 flex flex-wrap gap-2">
          {NAV_IDS.map((id) => {
            const active = activeSection === id;
            return (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setMobileOpen(false)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium ${
                  active
                    ? 'bg-[#D9AE62] text-[#0B0A0C]'
                    : 'bg-[#1A171C] text-[#F3EDE2] border border-[#D9AE62]/15'
                }`}
              >
                {ui.nav[id]}
              </a>
            );
          })}
        </nav>
      )}

      {/* Reading Progress Hairline */}
      <div className="h-[2px] w-full bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-[#D9AE62] via-[#F0CF8E] to-[#D9AE62] transition-[width] duration-150"
          style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
        />
      </div>
    </header>
  );
}
