import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import type { ContentBlock, GuideContent, UiStrings } from '../types';

interface SearchResult {
  id: string;
  sectionId: string;
  badge: string;
  title: string;
  snippet: string;
}

interface Props {
  open: boolean;
  onClose: () => void;
  content: GuideContent;
  ui: UiStrings;
}

function blockToText(b: ContentBlock): string {
  switch (b.type) {
    case 'paragraph':
    case 'heading':
      return b.text;
    case 'list':
      return b.items.join(' ');
    case 'callout':
      return [b.title ?? '', b.body ?? '', ...(b.items ?? [])].join(' ');
    case 'comparison':
      return [...b.doItems, ...b.dontItems].join(' ');
    case 'steps':
      return b.steps.map((s) => `${s.title} ${s.detail}`).join(' ');
    case 'table':
      return [...b.headers, ...b.rows.flat()].join(' ');
    case 'image':
      return b.caption ?? '';
    default:
      return '';
  }
}

export function SearchModal({ open, onClose, content, ui }: Props) {
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIdx(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  const index = useMemo<SearchResult[]>(() => {
    const items: SearchResult[] = [];

    for (const note of content.overview.keyNotes) {
      items.push({
        id: `note-${note.title}`,
        sectionId: 'overview',
        badge: note.tag || ui.nav.overview,
        title: note.title,
        snippet: note.body,
      });
    }

    for (const mem of content.overview.fadingMemories.memoriesBySource) {
      items.push({
        id: `mem-${mem.source}`,
        sectionId: 'fading-memories',
        badge: ui.search.memoryBadge,
        title: mem.memoryName,
        snippet: `${mem.summary} ${mem.whereItAppears} ${mem.whenItTriggers}`,
      });
    }

    for (const enc of content.encounters) {
      items.push({
        id: `enc-${enc.id}`,
        sectionId: enc.id,
        badge: enc.index,
        title: enc.name,
        snippet: `${enc.bossType} · ${enc.summary}`,
      });

      for (const bane of enc.banes) {
        items.push({
          id: `bane-${enc.id}-${bane.name}`,
          sectionId: enc.id,
          badge: `${enc.name.split(',')[0]} · ${ui.search.baneBadge}`,
          title: bane.name,
          snippet: bane.effect,
        });
      }

      for (const phase of enc.phases) {
        const text = phase.blocks.map(blockToText).join(' ');
        items.push({
          id: `phase-${enc.id}-${phase.id}`,
          sectionId: enc.id,
          badge: `${enc.name.split(',')[0]} · ${phase.tabLabel}`,
          title: phase.title,
          snippet: text,
        });
      }
    }

    return items;
  }, [content]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return index.slice(0, 12);
    return index
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.badge.toLowerCase().includes(q) ||
          item.snippet.toLowerCase().includes(q)
      )
      .slice(0, 20);
  }, [query, index]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query]);

  if (!open) return null;

  const jumpTo = (sectionId: string) => {
    onClose();
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={ui.nav.search}
    >
      <div
        className="w-full max-w-2xl rounded-2xl border border-[#D9AE62]/35 bg-[#131115] shadow-2xl shadow-black/80 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#D9AE62]/15">
          <Search className="w-4 h-4 text-[#D9AE62] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') onClose();
              if (e.key === 'ArrowDown') {
                e.preventDefault();
                setSelectedIdx((i) => Math.min(results.length - 1, i + 1));
              }
              if (e.key === 'ArrowUp') {
                e.preventDefault();
                setSelectedIdx((i) => Math.max(0, i - 1));
              }
              if (e.key === 'Enter' && results[selectedIdx]) {
                jumpTo(results[selectedIdx].sectionId);
              }
            }}
            placeholder={ui.search.placeholder}
            className="w-full bg-transparent text-sm text-[#F3EDE2] placeholder-[#7E7467] focus:outline-none"
          />
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-[#7E7467] hover:text-[#F3EDE2] hover:bg-[#1A171C] cursor-pointer"
            aria-label={ui.search.close}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="px-4 py-10 text-center text-sm text-[#7E7467]">
              {ui.search.noResults}
            </div>
          ) : (
            results.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => jumpTo(item.sectionId)}
                onMouseEnter={() => setSelectedIdx(idx)}
                className={`w-full text-left rounded-xl px-3.5 py-2.5 flex items-start justify-between gap-3 transition-colors cursor-pointer ${
                  idx === selectedIdx
                    ? 'bg-[#D9AE62]/15 border border-[#D9AE62]/30'
                    : 'border border-transparent hover:bg-[#1A171C]'
                }`}
              >
                <div className="min-w-0">
                  <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#D9AE62]">
                    {item.badge}
                  </div>
                  <div className="text-sm font-semibold text-[#F3EDE2] truncate">
                    {item.title}
                  </div>
                  <div className="text-xs text-[#B2A796] line-clamp-1 mt-0.5">
                    {item.snippet}
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#D9AE62] shrink-0 mt-2 opacity-70" />
              </button>
            ))
          )}
        </div>

        <div className="flex items-center justify-between px-4 py-2.5 border-t border-[#D9AE62]/15 bg-[#0B0A0C] text-[11px] font-mono-tech text-[#7E7467]">
          <span>{ui.search.hint}</span>
          <span>
            {results.length} {ui.search.resultCount}
          </span>
        </div>
      </div>
    </div>
  );
}
