import { useState } from 'react';
import { Compass, ArrowUpRight, Sparkles } from 'lucide-react';
import type { EncounterId, FadingMemoryItem, UiStrings } from '../../types';

interface Props {
  ui: UiStrings;
  encounterOrder: EncounterId[];
  memoriesBySource: FadingMemoryItem[];
}

const STEP_LABELS = [
  { id: 'intro', label: 'Intro', title: 'Destroy Temporal Locus', desc: 'Open triangle doors, break the locus, set up initial stability.' },
  { id: 'p1', label: 'Phase 1', title: 'Failed Experiment #1', desc: 'Complete first banished room minigame & dunk chronon energy.' },
  { id: 'p2', label: 'Phase 2', title: 'Failed Experiment #2', desc: 'Clear second room + overlapping memory orb mechanic.' },
  { id: 'p3', label: 'Phase 3', title: 'Long-Range 3-Plate DPS', desc: 'Coordinate all three damage plates from range and maximize extend.' },
  { id: 'final', label: 'Final Phase', title: 'Cube Path & Decoherence', desc: 'Ascend vanishing temporal cubes before Decoherence Imminent wipes the team.' },
];

const BOSS_NAMES: Record<EncounterId, string> = {
  agraios: 'Agraios',
  epoptes: 'Epoptes',
  iatros: 'Iatros',
  koregos: 'Koregos',
};

export function KoregosWorldlineTracker({ ui, encounterOrder, memoriesBySource }: Props) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [escapeImgOk, setEscapeImgOk] = useState(true);

  const memoryLookup = new Map(memoriesBySource.map((m) => [m.source, m]));

  // Map step to synced boss memory hint
  const stepMemory =
    activeIdx === 1
      ? memoryLookup.get(encounterOrder[0])
      : activeIdx === 2
        ? memoryLookup.get(encounterOrder[1])
        : activeIdx === 3
          ? memoryLookup.get(encounterOrder[2])
          : undefined;

  return (
    <div className="rounded-2xl border border-[#D9AE62]/25 bg-[#131115] overflow-hidden">
      {/* Subtle Final Phase Artwork Header */}
      {escapeImgOk && (
        <div className="relative h-28 sm:h-36 w-full overflow-hidden border-b border-[#D9AE62]/15">
          <img
            src="./art/art-koregos-escape.png"
            alt="Koregos vanishing cube ascent"
            onError={() => setEscapeImgOk(false)}
            className="w-full h-full object-cover object-center opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#131115] via-[#131115]/55 to-transparent" />
          <div className="absolute bottom-3 left-5 right-5 flex flex-wrap items-end justify-between gap-2">
            <div>
              <div className="flex items-center gap-2 text-[11px] font-mono-tech uppercase tracking-[0.18em] text-[#D9AE62]">
                <Sparkles className="w-3.5 h-3.5" />
                Interactive Tool · Koregos
              </div>
              <h3 className="font-display text-lg md:text-xl font-semibold text-[#F3EDE2]">
                {ui.trackers.koregosTitle}
              </h3>
            </div>
            <a
              href="#fading-memories"
              className="inline-flex items-center gap-1 rounded-lg border border-[#D9AE62]/30 bg-[#0B0A0C]/80 backdrop-blur px-2.5 py-1 text-[11px] font-mono-tech text-[#F0CF8E] hover:border-[#D9AE62]/70 transition-colors"
            >
              <Compass className="w-3 h-3" />
              {encounterOrder.map((id) => BOSS_NAMES[id]).join(' → ')}
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      )}

      <div className="p-5 md:p-6">
        {!escapeImgOk && (
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h3 className="font-display text-lg font-semibold text-[#F3EDE2]">
              {ui.trackers.koregosTitle}
            </h3>
            <a
              href="#fading-memories"
              className="text-xs font-mono-tech text-[#D9AE62] hover:underline"
            >
              {ui.trackers.koregosChangeOrder}
            </a>
          </div>
        )}

        <p className="text-sm text-[#B2A796] mb-5">{ui.trackers.koregosSubtitle}</p>

        {/* Horizontal Stepper */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mb-5">
          {STEP_LABELS.map((step, idx) => {
            const active = idx === activeIdx;
            const passed = idx < activeIdx;
            return (
              <button
                key={step.id}
                onClick={() => setActiveIdx(idx)}
                className={`rounded-xl border px-3 py-2.5 text-left transition-all cursor-pointer ${
                  active
                    ? 'border-[#D9AE62] bg-[#D9AE62]/15 text-[#F3EDE2]'
                    : passed
                      ? 'border-[#47D18C]/35 bg-[#47D18C]/8 text-[#B8F5D4]'
                      : 'border-[#D9AE62]/15 bg-[#1A171C] text-[#B2A796] hover:border-[#D9AE62]/40'
                }`}
              >
                <div className="font-mono-tech text-[10px] uppercase tracking-wider opacity-80">
                  {step.label}
                </div>
                <div className="text-xs font-semibold mt-0.5 truncate">{step.title}</div>
              </button>
            );
          })}
        </div>

        {/* Active Step Details */}
        <div className="rounded-xl border border-[#D9AE62]/15 bg-[#0B0A0C] p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[#D9AE62]">
              {STEP_LABELS[activeIdx].label}
            </div>
            <div className="font-display text-base font-semibold text-[#F3EDE2] mt-0.5">
              {STEP_LABELS[activeIdx].title}
            </div>
            <p className="text-sm text-[#B2A796] mt-1">{STEP_LABELS[activeIdx].desc}</p>
          </div>

          {stepMemory && (
            <div className="shrink-0 md:max-w-xs rounded-xl border border-[#4C8DF6]/35 bg-[#4C8DF6]/10 px-4 py-3">
              <div className="text-[10px] font-mono-tech uppercase tracking-wider text-[#9AC0FC]">
                {ui.trackers.koregosSyncedFrom} ({BOSS_NAMES[stepMemory.source]})
              </div>
              <div className="text-sm font-semibold text-[#F3EDE2] mt-0.5">
                {stepMemory.memoryName}
              </div>
              <div className="text-xs text-[#B2A796] mt-1 line-clamp-2">
                {stepMemory.whenItTriggers}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
