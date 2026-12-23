import { useState } from 'react';
import { Compass, ArrowUpRight, Sparkles } from 'lucide-react';
import type { EncounterId, FadingMemoryItem, UiStrings } from '../../types';

interface Props {
  ui: UiStrings;
  encounterOrder: EncounterId[];
  memoriesBySource: FadingMemoryItem[];
}

const BOSS_NAMES: Record<EncounterId, string> = {
  agraios: 'Agraios',
  epoptes: 'Epoptes',
  iatros: 'Iatros',
  koregos: 'Koregos',
};

export function KoregosWorldlineTracker({ ui, encounterOrder, memoriesBySource }: Props) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [escapeImgOk, setEscapeImgOk] = useState(true);

  const steps = ui.trackers.koregosSteps;
  const safeIdx = Math.min(activeIdx, Math.max(0, steps.length - 1));
  const currentStep = steps[safeIdx];
  const memoryLookup = new Map(memoriesBySource.map((m) => [m.source, m]));

  const stepMemory =
    safeIdx === 1
      ? memoryLookup.get(encounterOrder[0])
      : safeIdx === 2
        ? memoryLookup.get(encounterOrder[1])
        : safeIdx === 3
          ? memoryLookup.get(encounterOrder[2])
          : undefined;

  return (
    <div className="rounded-2xl border border-[#D9AE62]/25 bg-[#131115] overflow-hidden">
      {escapeImgOk && (
        <div className="relative h-28 sm:h-36 w-full overflow-hidden border-b border-[#D9AE62]/15">
          <img
            src="./art/art-koregos-escape.png"
            alt={ui.trackers.koregosEscapeAlt}
            onError={() => setEscapeImgOk(false)}
            className="w-full h-full object-cover object-center opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#131115] via-[#131115]/55 to-transparent" />
          <div className="absolute bottom-3 left-5 right-5 flex flex-wrap items-end justify-between gap-2">
            <div>
              <div className="flex items-center gap-2 text-[11px] font-mono-tech uppercase tracking-[0.18em] text-[#D9AE62]">
                <Sparkles className="w-3.5 h-3.5" />
                {ui.trackers.koregosBadge}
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 mb-5">
          {steps.map((step, idx) => {
            const active = idx === safeIdx;
            const passed = idx < safeIdx;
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
                <div className="text-xs font-semibold mt-0.5 leading-snug">{step.title}</div>
              </button>
            );
          })}
        </div>

        {currentStep && (
          <div className="rounded-xl border border-[#D9AE62]/15 bg-[#0B0A0C] p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[#D9AE62]">
                {currentStep.label}
              </div>
              <div className="font-display text-base font-semibold text-[#F3EDE2] mt-0.5">
                {currentStep.title}
              </div>
              <p className="text-sm text-[#B2A796] mt-1">{currentStep.desc}</p>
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
        )}
      </div>
    </div>
  );
}
