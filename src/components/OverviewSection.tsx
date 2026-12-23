import { ArrowRight, CheckCircle2, Sparkles, Compass, ShieldAlert } from 'lucide-react';
import type { EncounterId, GuideContent, UiStrings } from '../types';
import { SafeArt } from './SafeArt';
import { BlockRenderer } from './BlockRenderer';

const ORDER_OPTIONS: EncounterId[][] = [
  ['agraios', 'epoptes', 'iatros'],
  ['agraios', 'iatros', 'epoptes'],
  ['epoptes', 'agraios', 'iatros'],
  ['epoptes', 'iatros', 'agraios'],
  ['iatros', 'agraios', 'epoptes'],
  ['iatros', 'epoptes', 'agraios'],
];

const SHORT_NAMES: Record<EncounterId, string> = {
  agraios: 'Agraios',
  epoptes: 'Epoptes',
  iatros: 'Iatros',
  koregos: 'Koregos',
};

interface Props {
  content: GuideContent;
  ui: UiStrings;
  encounterOrder: EncounterId[];
  onChangeOrder: (order: EncounterId[]) => void;
  onOpenLightbox: (src: string, caption?: string) => void;
}

export function OverviewSection({
  content,
  ui,
  encounterOrder,
  onChangeOrder,
  onOpenLightbox,
}: Props) {
  const { overview, encounters } = content;
  const fm = overview.fadingMemories;
  const recKey = fm.recommendedOrder.join('-');
  const currentKey = encounterOrder.join('-');
  const memoryBySource = new Map(fm.memoriesBySource.map((m) => [m.source, m]));

  // For each boss in the selected order, show which prior bosses' memories are active
  const slots: { id: EncounterId; slotNum: number; activeMemories: EncounterId[] }[] = [
    { id: encounterOrder[0], slotNum: 1, activeMemories: [] },
    { id: encounterOrder[1], slotNum: 2, activeMemories: [encounterOrder[0]] },
    { id: encounterOrder[2], slotNum: 3, activeMemories: [encounterOrder[0], encounterOrder[1]] },
    { id: 'koregos', slotNum: 4, activeMemories: [...encounterOrder] },
  ];

  return (
    <section id="overview" className="relative py-16 md:py-24 border-b border-[#D9AE62]/15 bg-[#0B0A0C]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Intro Prose */}
        <div className="max-w-3xl">
          <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#D9AE62] mb-2">
            {ui.overview.sectionLabel}
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F3EDE2] mb-5">
            {overview.keyNotesTitle}
          </h2>
          <div className="space-y-3.5 text-[15.5px] leading-[1.68] text-[#B2A796]">
            {overview.introParagraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </div>

        {/* Key Notes & FAQ Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {overview.keyNotes.map((note, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-[#D9AE62]/18 bg-[#131115] p-5 hover:border-[#D9AE62]/40 transition-colors"
            >
              <div className="flex items-center justify-between gap-3 mb-2">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#D9AE62] rounded-md border border-[#D9AE62]/25 bg-[#1A171C] px-2 py-0.5">
                  {note.tag}
                </span>
              </div>
              <h3 className="font-display text-lg font-semibold text-[#F3EDE2] mb-2">
                {note.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#B2A796]">{note.body}</p>
            </div>
          ))}
        </div>

        {/* Optional Extra Overview Blocks */}
        {overview.blocks && overview.blocks.length > 0 && (
          <div className="space-y-5">
            <BlockRenderer
              blocks={overview.blocks}
              ui={ui}
              onOpenLightbox={onOpenLightbox}
            />
          </div>
        )}

        {/* Interactive Fading Memories & Encounter Order Simulator */}
        <div
          id="fading-memories"
          className="rounded-3xl border border-[#D9AE62]/25 bg-[#131115] overflow-hidden"
        >
          <div className="relative p-6 sm:p-8 border-b border-[#D9AE62]/15 overflow-hidden">
            <div className="absolute inset-0 opacity-25 pointer-events-none">
              <SafeArt
                src="./art/art-fading-memories.png"
                alt=""
                className="w-full h-full object-cover object-right"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#131115] via-[#131115]/90 to-transparent" />
            </div>

            <div className="relative max-w-3xl">
              <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#D9AE62] mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                {ui.overview.simulatorLabel}
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F3EDE2]">
                {fm.title}
              </h3>
              <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#B2A796]">
                {fm.description}
              </p>

              {/* Order Picker Pills */}
              <div className="mt-6">
                <div className="text-xs font-mono-tech uppercase tracking-wider text-[#B2A796] mb-2.5">
                  {ui.overview.selectOrderLabel}
                </div>
                <div className="flex flex-wrap gap-2">
                  {ORDER_OPTIONS.map((opt) => {
                    const key = opt.join('-');
                    const isSelected = key === currentKey;
                    const isRec = key === recKey;
                    return (
                      <button
                        key={key}
                        onClick={() => onChangeOrder(opt)}
                        className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-mono-tech font-medium transition-all cursor-pointer ${
                          isSelected
                            ? 'border-[#D9AE62] bg-[#D9AE62] text-[#0B0A0C] shadow-[0_0_20px_rgba(217,174,98,0.22)]'
                            : 'border-[#D9AE62]/20 bg-[#1A171C] text-[#F3EDE2] hover:border-[#D9AE62]/50'
                        }`}
                      >
                        <span>{opt.map((id) => SHORT_NAMES[id]).join(' → ')}</span>
                        {isRec && (
                          <span
                            className={`text-[9px] uppercase px-1.5 py-0.5 rounded font-bold ${
                              isSelected
                                ? 'bg-[#0B0A0C]/20 text-[#0B0A0C]'
                                : 'bg-[#47D18C]/15 text-[#47D18C]'
                            }`}
                          >
                            ★
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Simulator Output Grid */}
          <div className="p-6 sm:p-8 space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
              {slots.map(({ id, slotNum, activeMemories }) => {
                const enc = encounters.find((e) => e.id === id);
                return (
                  <div
                    key={id}
                    className="rounded-2xl border border-[#D9AE62]/18 bg-[#0B0A0C] p-4 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#D9AE62]">
                          {ui.overview.slotPrefix} 0{slotNum}
                        </span>
                        <a
                          href={`#${id}`}
                          className="text-[11px] font-mono-tech text-[#B2A796] hover:text-[#F0CF8E] transition-colors"
                        >
                          {ui.overview.jumpArrow}
                        </a>
                      </div>
                      <div className="font-display text-lg font-semibold text-[#F3EDE2]">
                        {enc?.name ?? SHORT_NAMES[id]}
                      </div>

                      <div className="mt-3 space-y-2.5">
                        {activeMemories.length === 0 ? (
                          <div className="rounded-lg border border-[#47D18C]/25 bg-[#47D18C]/8 px-3 py-2.5 text-xs text-[#B8F5D4] flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#47D18C] shrink-0" />
                            {ui.overview.cleanBaseMechanics}
                          </div>
                        ) : (
                          activeMemories.map((srcId) => {
                            const mem = memoryBySource.get(srcId);
                            if (!mem) return null;
                            return (
                              <div
                                key={srcId}
                                className="rounded-lg border border-[#D9AE62]/18 bg-[#1A171C] p-2.5 text-xs"
                              >
                                <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#F0CF8E]">
                                  + {mem.memoryName}
                                </div>
                                <div className="text-[#B2A796] mt-1 leading-snug">
                                  <strong className="text-[#F3EDE2]">{ui.overview.whereLabel}:</strong>{' '}
                                  {mem.whereItAppears}
                                </div>
                                <div className="text-[#7E7467] mt-0.5 leading-snug">
                                  <strong className="text-[#B2A796]">{ui.overview.whenLabel}:</strong>{' '}
                                  {mem.whenItTriggers}
                                </div>
                              </div>
                            );
                          })
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Recommended Note */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-[#47D18C]/25 bg-[#47D18C]/8 px-4 py-3 text-xs sm:text-sm text-[#B8F5D4]">
              <div className="flex items-start gap-2.5">
                <ShieldAlert className="w-4 h-4 text-[#47D18C] shrink-0 mt-0.5" />
                <span>{fm.recommendedNote}</span>
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-[#47D18C] shrink-0">
                <Compass className="w-3.5 h-3.5" />
                {ui.overview.syncedNote}
              </span>
            </div>
          </div>
        </div>

        {/* 4 Boss Roster Cards */}
        <div>
          <div className="mb-6">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F3EDE2]">
              {ui.overview.rosterTitle}
            </h3>
            <p className="text-sm text-[#B2A796] mt-1">{ui.overview.rosterSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {encounters.map((enc) => (
              <a
                key={enc.id}
                href={`#${enc.id}`}
                className="group relative rounded-2xl border border-[#D9AE62]/18 bg-[#131115] overflow-hidden hover:border-[#D9AE62]/55 transition-all"
              >
                <div className="relative h-44 sm:h-48 overflow-hidden">
                  <SafeArt
                    src={enc.heroArt}
                    alt={enc.name}
                    fallbackLabel={enc.name}
                    className="w-full h-full object-cover object-[50%_22%] group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#131115] via-[#131115]/35 to-transparent" />
                  <div className="absolute top-3 left-3 inline-flex items-center gap-2 rounded-lg border border-[#D9AE62]/30 bg-[#0B0A0C]/80 backdrop-blur px-2.5 py-1">
                    <span className="font-mono-tech text-xs font-bold text-[#F0CF8E]">
                      {enc.index}
                    </span>
                    <span className="text-[11px] text-[#B2A796]">{enc.recommendedSlot}</span>
                  </div>
                </div>

                <div className="p-5">
                  <h4 className="font-display text-xl font-bold text-[#F3EDE2] group-hover:text-[#F0CF8E] transition-colors">
                    {enc.name}
                  </h4>
                  <p className="text-xs font-mono-tech text-[#D9AE62] mt-0.5">{enc.bossType}</p>
                  <p className="text-sm text-[#B2A796] mt-2.5 line-clamp-2 leading-relaxed">
                    {enc.summary}
                  </p>

                  <div className="mt-4 pt-3.5 border-t border-[#D9AE62]/12 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="text-[#7E7467]">
                      <span className="text-[#B2A796] font-medium">{ui.overview.roleSplitLabel}:</span>{' '}
                      {enc.roleSplit}
                    </div>
                    <span className="inline-flex items-center gap-1 font-medium text-[#F0CF8E] group-hover:translate-x-0.5 transition-transform">
                      {ui.overview.jumpToEncounter}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
