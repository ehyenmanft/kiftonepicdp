import { useRef, useState } from 'react';
import {
  ShieldAlert,
  Sword,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import type { EncounterData, EncounterId, FadingMemoryItem, UiStrings } from '../types';
import { SafeArt } from './SafeArt';
import { BlockRenderer } from './BlockRenderer';
import { AgraiosCoilTracker } from './trackers/AgraiosCoilTracker';
import { EpoptesEyeHelper } from './trackers/EpoptesEyeHelper';
import { IatrosRotationMapper } from './trackers/IatrosRotationMapper';
import { KoregosWorldlineTracker } from './trackers/KoregosWorldlineTracker';

interface Props {
  encounter: EncounterData;
  ui: UiStrings;
  altBg?: boolean;
  encounterOrder: EncounterId[];
  memoriesBySource: FadingMemoryItem[];
  onOpenLightbox: (src: string, caption?: string) => void;
}

export function EncounterSection({
  encounter,
  ui,
  altBg = false,
  encounterOrder,
  memoriesBySource,
  onOpenLightbox,
}: Props) {
  const [activePhaseId, setActivePhaseId] = useState(encounter.phases[0]?.id ?? '');
  const [expandAll, setExpandAll] = useState(false);
  const phaseContainerRef = useRef<HTMLDivElement>(null);

  const jumpToPhase = (phaseId: string) => {
    setExpandAll(false);
    setActivePhaseId(phaseId);
    phaseContainerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const activeIndex = Math.max(
    0,
    encounter.phases.findIndex((p) => p.id === activePhaseId)
  );
  const currentPhase = encounter.phases[activeIndex] ?? encounter.phases[0];

  return (
    <section
      id={encounter.id}
      className={`border-b border-[#D9AE62]/15 py-16 md:py-24 ${
        altBg ? 'bg-[#131115]/60' : 'bg-[#0B0A0C]'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Dramatic Boss Header Banner */}
        <div className="relative rounded-3xl border border-[#D9AE62]/22 overflow-hidden bg-[#131115]">
          <div className="relative h-60 sm:h-72 lg:h-80 w-full">
            <SafeArt
              src={encounter.heroArt}
              alt={encounter.name}
              fallbackLabel={`${ui.encounter.encounterPrefix} ${encounter.index}`}
              className="w-full h-full object-cover object-[50%_22%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#131115] via-[#131115]/55 to-[#0B0A0C]/25" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#131115]/90 via-[#131115]/40 to-transparent" />

            <div className="absolute bottom-6 left-6 right-6 max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-lg border border-[#D9AE62]/40 bg-[#0B0A0C]/75 backdrop-blur px-2.5 py-1 mb-3">
                <span className="font-mono-tech text-xs font-bold text-[#F0CF8E]">
                  {encounter.index}
                </span>
                <span className="text-[11px] font-mono-tech uppercase tracking-wider text-[#B2A796]">
                  {encounter.bossType}
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F3EDE2]">
                {encounter.name}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#D8CFC0] max-w-2xl">
                {encounter.subtitle}
              </p>
            </div>
          </div>

          {/* Metadata Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#D9AE62]/15 border-t border-[#D9AE62]/15 bg-[#0B0A0C]/70 text-xs">
            <div className="px-5 py-3.5">
              <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#7E7467]">
                {ui.encounter.bossTypeLabel}
              </div>
              <div className="font-medium text-[#F3EDE2] mt-0.5">{encounter.bossType}</div>
            </div>
            <div className="px-5 py-3.5">
              <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#7E7467]">
                {ui.encounter.orderLabel}
              </div>
              <div className="font-medium text-[#F0CF8E] mt-0.5">{encounter.recommendedSlot}</div>
            </div>
            <div className="px-5 py-3.5">
              <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#7E7467]">
                {ui.encounter.memoryGivenLabel}
              </div>
              <div className="font-medium text-[#F3EDE2] mt-0.5">{encounter.memoryGranted}</div>
            </div>
            <div className="px-5 py-3.5">
              <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#7E7467]">
                {ui.encounter.roleSplitLabel}
              </div>
              <div className="font-medium text-[#F3EDE2] mt-0.5">{encounter.roleSplit}</div>
            </div>
          </div>
        </div>

        {/* At-a-Glance: Banes + Loadouts Side-by-Side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Banes Card */}
          <div className="rounded-2xl border border-[#E04F44]/25 bg-[#131115] p-5">
            <div className="flex items-center gap-2 font-display text-base font-semibold text-[#F3EDE2] mb-3.5">
              <ShieldAlert className="w-4 h-4 text-[#E04F44]" />
              {ui.encounter.banesTitle}
            </div>
            {encounter.banes.length === 0 ? (
              <p className="text-sm text-[#7E7467]">{ui.encounter.noBanes}</p>
            ) : (
              <div className="space-y-2.5">
                {encounter.banes.map((bane, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-[#E04F44]/18 bg-[#0B0A0C] px-3.5 py-2.5"
                  >
                    <div className="font-mono-tech text-xs font-semibold text-[#F79A93]">
                      {bane.name}
                    </div>
                    <p className="text-xs sm:text-sm text-[#B2A796] mt-0.5 leading-relaxed">
                      {bane.effect}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Loadouts Card */}
          <div className="rounded-2xl border border-[#D9AE62]/22 bg-[#131115] p-5">
            <div className="flex items-center gap-2 font-display text-base font-semibold text-[#F3EDE2] mb-3.5">
              <Sword className="w-4 h-4 text-[#D9AE62]" />
              {ui.encounter.loadoutsTitle}
            </div>
            <div className="space-y-2.5">
              {encounter.loadouts.map((loadout, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-[#D9AE62]/15 bg-[#0B0A0C] px-3.5 py-2.5"
                >
                  <div className="font-mono-tech text-xs font-semibold text-[#F0CF8E]">
                    {loadout.role}
                  </div>
                  <p className="text-xs sm:text-sm text-[#D8CFC0] mt-0.5 leading-relaxed">
                    {loadout.items}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Encounter-Specific Interactive Tracker */}
        {encounter.id === 'agraios' && <AgraiosCoilTracker ui={ui} />}
        {encounter.id === 'epoptes' && <EpoptesEyeHelper ui={ui} />}
        {encounter.id === 'iatros' && <IatrosRotationMapper ui={ui} />}
        {encounter.id === 'koregos' && (
          <KoregosWorldlineTracker
            ui={ui}
            encounterOrder={encounterOrder}
            memoriesBySource={memoriesBySource}
          />
        )}

        {/* Phase Tabs + Expand All Toggle */}
        <div
          ref={phaseContainerRef}
          className="scroll-mt-20 rounded-2xl border border-[#D9AE62]/20 bg-[#131115]"
        >
          <div className="sticky top-16 z-20 rounded-t-2xl border-b border-[#D9AE62]/15 bg-[#0B0A0C]/92 backdrop-blur-xl px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
              {encounter.phases.map((phase) => {
                const active = !expandAll && phase.id === currentPhase?.id;
                return (
                  <button
                    key={phase.id}
                    onClick={() => {
                      setExpandAll(false);
                      setActivePhaseId(phase.id);
                    }}
                    className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                      active
                        ? 'bg-[#D9AE62] text-[#0B0A0C] font-semibold'
                        : 'text-[#B2A796] hover:text-[#F3EDE2] hover:bg-[#1A171C]'
                    }`}
                  >
                    {phase.tabLabel}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => setExpandAll((e) => !e)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#D9AE62]/25 bg-[#1A171C] px-3 py-1.5 text-xs font-medium text-[#F0CF8E] hover:border-[#D9AE62]/60 transition-colors shrink-0 cursor-pointer"
            >
              {expandAll ? (
                <>
                  <Minimize2 className="w-3.5 h-3.5" />
                  {ui.encounter.collapseAll}
                </>
              ) : (
                <>
                  <Maximize2 className="w-3.5 h-3.5" />
                  {ui.encounter.expandAll}
                </>
              )}
            </button>
          </div>

          <div className="p-5 sm:p-8">
            {expandAll ? (
              <div className="space-y-12 divide-y divide-[#D9AE62]/15">
                {encounter.phases.map((phase, pIdx) => (
                  <div key={phase.id} className={pIdx > 0 ? 'pt-10' : ''}>
                    <div className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#D9AE62] mb-1">
                      {phase.tabLabel}
                    </div>
                    <h3 className="font-display text-2xl font-bold text-[#F3EDE2] mb-5">
                      {phase.title}
                    </h3>
                    <BlockRenderer
                      blocks={phase.blocks}
                      ui={ui}
                      onOpenLightbox={onOpenLightbox}
                    />
                  </div>
                ))}
              </div>
            ) : (
              currentPhase && (
                <div key={currentPhase.id} className="animate-fade-in-up">
                  <div className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#D9AE62] mb-1">
                    {currentPhase.tabLabel}
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F3EDE2] mb-6">
                    {currentPhase.title}
                  </h3>
                  <BlockRenderer
                    blocks={currentPhase.blocks}
                    ui={ui}
                    onOpenLightbox={onOpenLightbox}
                  />

                  {/* Prev / Next Phase Buttons */}
                  {encounter.phases.length > 1 && (
                    <div className="mt-8 pt-6 border-t border-[#D9AE62]/15 flex items-center justify-between gap-3">
                      <button
                        disabled={activeIndex === 0}
                        onClick={() =>
                          jumpToPhase(encounter.phases[activeIndex - 1].id)
                        }
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#D9AE62]/20 bg-[#1A171C] px-3.5 py-2 text-xs font-medium text-[#F3EDE2] hover:border-[#D9AE62]/50 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        {ui.encounter.previousPhase}
                      </button>
                      <span className="font-mono-tech text-xs text-[#7E7467]">
                        {activeIndex + 1} / {encounter.phases.length}
                      </span>
                      <button
                        disabled={activeIndex === encounter.phases.length - 1}
                        onClick={() =>
                          jumpToPhase(encounter.phases[activeIndex + 1].id)
                        }
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#D9AE62]/20 bg-[#1A171C] px-3.5 py-2 text-xs font-medium text-[#F3EDE2] hover:border-[#D9AE62]/50 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                      >
                        {ui.encounter.nextPhase}
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
