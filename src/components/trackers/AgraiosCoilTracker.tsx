import { useState } from 'react';
import { RotateCcw, CheckCircle2, CircleDashed, Sparkles } from 'lucide-react';
import type { UiStrings } from '../../types';
import { SafeArt } from '../SafeArt';

type CoilColor = 'unset' | 'red' | 'blue' | 'white';

const COLOR_STYLE: Record<
  CoilColor,
  { short: string; hex: string; ring: string; bg: string; text: string }
> = {
  unset: {
    short: '—',
    hex: '#7E7467',
    ring: 'rgba(217, 174, 98, 0.28)',
    bg: 'rgba(26, 23, 28, 0.9)',
    text: '#B2A796',
  },
  red: {
    short: 'R',
    hex: '#E04F44',
    ring: 'rgba(224, 79, 68, 0.85)',
    bg: 'rgba(224, 79, 68, 0.16)',
    text: '#F79A93',
  },
  blue: {
    short: 'B',
    hex: '#4C8DF6',
    ring: 'rgba(76, 141, 246, 0.85)',
    bg: 'rgba(76, 141, 246, 0.16)',
    text: '#9AC0FC',
  },
  white: {
    short: 'W',
    hex: '#EAEFF7',
    ring: 'rgba(234, 239, 247, 0.85)',
    bg: 'rgba(234, 239, 247, 0.14)',
    text: '#FFFFFF',
  },
};

const CYCLE: CoilColor[] = ['unset', 'red', 'blue', 'white'];

// Approximate sundial layout matching 3 left, 2 right (1-5)
const COIL_COORDS = [
  { id: 1, x: 18, y: 26 },
  { id: 2, x: 14, y: 55 },
  { id: 3, x: 28, y: 80 },
  { id: 4, x: 80, y: 30 },
  { id: 5, x: 76, y: 74 },
];

interface Props {
  ui: UiStrings;
}

export function AgraiosCoilTracker({ ui }: Props) {
  const [coils, setCoils] = useState<CoilColor[]>(['unset', 'unset', 'unset', 'unset', 'unset']);

  const labels: Record<CoilColor, string> = {
    unset: ui.trackers.agraiosUnset,
    red: ui.trackers.agraiosRedLabel,
    blue: ui.trackers.agraiosBlueLabel,
    white: ui.trackers.agraiosWhiteLabel,
  };

  const cycleCoil = (idx: number) => {
    setCoils((prev) => {
      const next = [...prev];
      const current = CYCLE.indexOf(prev[idx]);
      next[idx] = CYCLE[(current + 1) % CYCLE.length];
      return next;
    });
  };

  const reset = () => setCoils(['unset', 'unset', 'unset', 'unset', 'unset']);

  const counts = {
    red: coils.filter((c) => c === 'red').length,
    blue: coils.filter((c) => c === 'blue').length,
    white: coils.filter((c) => c === 'white').length,
  };
  const totalTagged = counts.red + counts.blue + counts.white;
  const sortedCounts = [counts.red, counts.blue, counts.white].sort((a, b) => b - a);
  const isValidParity =
    totalTagged === 5 && sortedCounts[0] === 2 && sortedCounts[1] === 2 && sortedCounts[2] === 1;
  const isOverLimit = sortedCounts[0] > 2;

  const soloColor: CoilColor | null = isValidParity
    ? (['red', 'blue', 'white'] as const).find((c) => counts[c] === 1) ?? null
    : null;

  return (
    <div className="rounded-2xl border border-[#D9AE62]/25 bg-[#131115] overflow-hidden">
      {/* Studio-lit Chronon Triad Legend Banner */}
      <div className="relative h-20 sm:h-24 w-full border-b border-[#D9AE62]/15 bg-[#0B0A0C] overflow-hidden">
        <SafeArt
          src="./art/art-chronon-triad.png"
          alt={ui.trackers.agraiosTriadAlt}
          className="w-full h-full object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#131115] via-[#131115]/45 to-[#0B0A0C]/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0A0C]/80 via-transparent to-[#0B0A0C]/80" />
        <div className="absolute bottom-2.5 left-5 right-5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-[11px] font-mono-tech uppercase tracking-[0.18em] text-[#D9AE62]">
            <Sparkles className="w-3.5 h-3.5" />
            {ui.trackers.agraiosBadge}
          </div>
          <div className="hidden sm:flex items-center gap-3 text-[10px] font-mono-tech uppercase tracking-wider">
            <span className="inline-flex items-center gap-1.5 text-[#F79A93]">
              <span className="w-2 h-2 rounded-full bg-[#E04F44]" />
              {ui.trackers.agraiosRedLabel}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#FFFFFF]">
              <span className="w-2 h-2 rounded-full bg-[#EAEFF7]" />
              {ui.trackers.agraiosWhiteLabel}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#9AC0FC]">
              <span className="w-2 h-2 rounded-full bg-[#4C8DF6]" />
              {ui.trackers.agraiosBlueLabel}
            </span>
          </div>
        </div>
      </div>

      <div className="p-5 md:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
          <div>
            <h3 className="font-display text-lg md:text-xl font-semibold text-[#F3EDE2]">
              {ui.trackers.agraiosTitle}
            </h3>
            <p className="text-sm text-[#B2A796] mt-1">{ui.trackers.agraiosSubtitle}</p>
          </div>

          <button
            onClick={reset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#D9AE62]/25 bg-[#1A171C] px-3 py-1.5 text-xs font-medium text-[#F3EDE2] hover:border-[#D9AE62]/60 hover:bg-[#211D24] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#D9AE62]" />
            {ui.trackers.agraiosReset}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          {/* Sundial Arena Map */}
          <div className="lg:col-span-7 relative aspect-[16/10] w-full rounded-xl border border-[#D9AE62]/15 bg-[#0B0A0C] overflow-hidden bg-vex-grid">
            <svg
              viewBox="0 0 100 62"
              className="absolute inset-0 w-full h-full pointer-events-none opacity-45"
              aria-hidden="true"
            >
              <circle cx="50" cy="31" r="24" fill="none" stroke="#D9AE62" strokeOpacity="0.28" strokeWidth="0.3" strokeDasharray="1.5 1.5" />
              <circle cx="50" cy="31" r="14" fill="none" stroke="#D9AE62" strokeOpacity="0.22" strokeWidth="0.3" />
              <circle cx="50" cy="31" r="5" fill="rgba(217,174,98,0.12)" stroke="#D9AE62" strokeOpacity="0.5" strokeWidth="0.35" />
              <line x1="50" y1="7" x2="50" y2="55" stroke="#D9AE62" strokeOpacity="0.14" strokeWidth="0.25" />
              <line x1="10" y1="31" x2="90" y2="31" stroke="#D9AE62" strokeOpacity="0.14" strokeWidth="0.25" />
            </svg>

            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
              <div className="w-12 h-12 mx-auto rounded-full border border-[#D9AE62]/45 bg-[#1A171C]/90 flex items-center justify-center shadow-[0_0_24px_rgba(217,174,98,0.16)]">
                <span className="font-mono-tech text-[10px] font-semibold tracking-wider text-[#F0CF8E]">
                  {ui.trackers.agraiosBossLabel}
                </span>
              </div>
              <div className="mt-1.5 text-[10px] font-mono-tech uppercase tracking-wider text-[#7E7467]">
                {ui.trackers.agraiosMidLabel}
              </div>
            </div>

            {COIL_COORDS.map((pos, idx) => {
              const state = coils[idx];
              const meta = COLOR_STYLE[state];
              const sideLabel = ui.trackers.agraiosSides[idx] ?? '';
              return (
                <button
                  key={pos.id}
                  onClick={() => cycleCoil(idx)}
                  style={{
                    left: `${pos.x}%`,
                    top: `${pos.y}%`,
                    borderColor: meta.ring,
                    backgroundColor: meta.bg,
                    boxShadow: state === 'unset' ? 'none' : `0 0 18px ${meta.bg}`,
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 w-[78px] sm:w-[90px] rounded-xl border-2 px-2 py-2 text-center transition-all hover:scale-105 active:scale-95 cursor-pointer"
                  aria-label={`${ui.trackers.agraiosCoilPrefix} ${pos.id}: ${labels[state]}`}
                >
                  <div className="flex items-center justify-center gap-1.5">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: meta.hex }}
                    />
                    <span className="font-mono-tech text-xs font-bold text-[#F3EDE2]">
                      #{pos.id}
                    </span>
                  </div>
                  <div
                    className="text-[11px] font-semibold mt-0.5 truncate"
                    style={{ color: meta.text }}
                  >
                    {labels[state]}
                  </div>
                  <div className="text-[9px] text-[#7E7467] hidden sm:block">{sideLabel}</div>
                </button>
              );
            })}
          </div>

          {/* Parity Status & Quick Counts */}
          <div className="lg:col-span-5 space-y-4">
            <div className="grid grid-cols-3 gap-2.5">
              {(['red', 'blue', 'white'] as const).map((color) => {
                const meta = COLOR_STYLE[color];
                const count = counts[color];
                const over = count > 2;
                return (
                  <div
                    key={color}
                    className={`rounded-xl border p-3 text-center transition-colors ${
                      over
                        ? 'border-[#E04F44] bg-[#E04F44]/15'
                        : 'border-[#D9AE62]/15 bg-[#1A171C]'
                    }`}
                  >
                    <div className="flex items-center justify-center gap-1.5 mb-1">
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: meta.hex }}
                      />
                      <span className="text-xs font-medium text-[#B2A796]">{labels[color]}</span>
                    </div>
                    <div className="font-mono-tech text-2xl font-bold text-[#F3EDE2]">
                      {count}
                    </div>
                    <div className="text-[10px] font-mono-tech text-[#7E7467]">
                      {count === 2
                        ? ui.trackers.agraiosPairTag
                        : count === 1
                          ? ui.trackers.agraiosSoloTag
                          : over
                            ? ui.trackers.agraiosTooManyTag
                            : '—'}
                    </div>
                  </div>
                );
              })}
            </div>

            <div
              className={`rounded-xl border p-3.5 flex items-start gap-2.5 text-sm ${
                isValidParity
                  ? 'border-[#47D18C]/40 bg-[#47D18C]/10 text-[#B8F5D4]'
                  : isOverLimit
                    ? 'border-[#E04F44]/50 bg-[#E04F44]/10 text-[#F7B2AC]'
                    : 'border-[#D9AE62]/20 bg-[#1A171C] text-[#B2A796]'
              }`}
            >
              {isValidParity ? (
                <CheckCircle2 className="w-4 h-4 text-[#47D18C] shrink-0 mt-0.5" />
              ) : (
                <CircleDashed className="w-4 h-4 text-[#D9AE62] shrink-0 mt-0.5" />
              )}
              <div>
                <div className="font-semibold text-[#F3EDE2]">
                  {isValidParity
                    ? ui.trackers.agraiosParityOk
                    : isOverLimit
                      ? ui.trackers.agraiosParityOver
                      : ui.trackers.agraiosParityWait}
                </div>
                <div className="text-xs mt-0.5 opacity-90">
                  {isValidParity && soloColor
                    ? ui.trackers.agraiosParitySoloTip.replace('{color}', labels[soloColor])
                    : ui.trackers.agraiosCycleHint}
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[#D9AE62]/15 bg-[#0B0A0C] px-3.5 py-2.5 flex items-center justify-between">
              <span className="text-[11px] font-mono-tech uppercase tracking-wider text-[#7E7467]">
                {ui.trackers.agraiosCalloutCode}
              </span>
              <span className="font-mono-tech text-sm font-semibold tracking-[0.22em] text-[#F0CF8E]">
                {coils.map((c) => COLOR_STYLE[c].short).join(' ')}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
