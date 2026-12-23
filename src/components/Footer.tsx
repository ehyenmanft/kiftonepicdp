import { ArrowUp, Globe } from 'lucide-react';
import type { GuideContent, LangCode, UiStrings } from '../types';
import { LANG_LIST } from '../i18n';

interface Props {
  content: GuideContent;
  ui: UiStrings;
  lang: LangCode;
  onChangeLang: (lang: LangCode) => void;
}

export function Footer({ content, ui, lang, onChangeLang }: Props) {
  return (
    <footer className="bg-[#0B0A0C] border-t border-[#D9AE62]/20 pt-14 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-[#D9AE62]/12">
          {/* Brand */}
          <div className="md:col-span-1 space-y-3">
            <div className="font-display text-lg font-bold text-[#F3EDE2]">
              {ui.brandShort}
            </div>
            <p className="text-xs leading-relaxed text-[#7E7467]">{ui.footer.tagline}</p>
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 text-xs font-mono-tech text-[#D9AE62] hover:text-[#F0CF8E] transition-colors"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              {ui.footer.backToTop}
            </a>
          </div>

          {/* Encounters */}
          <div>
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#D9AE62] mb-3">
              {ui.footer.encountersTitle}
            </div>
            <ul className="space-y-2 text-sm text-[#B2A796]">
              {content.encounters.map((enc) => (
                <li key={enc.id}>
                  <a
                    href={`#${enc.id}`}
                    className="hover:text-[#F0CF8E] transition-colors"
                  >
                    {enc.index} · {enc.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Credits */}
          <div>
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#D9AE62] mb-3">
              {ui.footer.creditsTitle}
            </div>
            <ul className="space-y-2 text-xs text-[#B2A796]">
              <li>
                {ui.hero.writtenBy}:{' '}
                <span className="text-[#F3EDE2] font-medium">{content.meta.author}</span>
              </li>
              <li>
                {ui.hero.graphicsBy}:{' '}
                <span className="text-[#F3EDE2] font-medium">{content.meta.graphicsBy}</span>
              </li>
              <li>
                {ui.hero.webBy}:{' '}
                <span className="text-[#F0CF8E] font-medium">Ehyenma.nft</span>
              </li>
              <li>
                {ui.hero.shoutouts}:{' '}
                <span className="text-[#F3EDE2]">{content.meta.shoutouts.join(', ')}</span>
              </li>
            </ul>
          </div>

          {/* Language Switcher Mirror */}
          <div>
            <div className="flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#D9AE62] mb-3">
              <Globe className="w-3.5 h-3.5" />
              {ui.footer.languageTitle}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {LANG_LIST.map((item) => {
                const active = item.code === lang;
                return (
                  <button
                    key={item.code}
                    onClick={() => onChangeLang(item.code)}
                    className={`rounded-lg border px-2.5 py-1.5 text-xs font-mono-tech transition-colors cursor-pointer ${
                      active
                        ? 'border-[#D9AE62] bg-[#D9AE62] text-[#0B0A0C] font-bold'
                        : 'border-[#D9AE62]/20 bg-[#1A171C] text-[#B2A796] hover:text-[#F3EDE2] hover:border-[#D9AE62]/50'
                    }`}
                  >
                    {item.short}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <p className="pt-6 text-[11px] text-[#7E7467] text-center">{ui.footer.disclaimer}</p>
      </div>
    </footer>
  );
}
