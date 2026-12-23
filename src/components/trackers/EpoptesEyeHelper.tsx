import { useState } from 'react';
import { Eye, FlipHorizontal2, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import type { UiStrings } from '../../types';

const CHAIN_STEPS = [
  {
    step: '1',
    caller: 'Kronk',
    sees: 'Kifton’s lit eyes',
    calls: '"Kifton — Top Left & Mid Right"',
    note: 'Nobody reads their own plate. The caller looks across to the teammate’s shield.',
  },
  {
    step: '2',
    caller: 'Kifton',
    sees: 'Froggy’s lit eyes',
    calls: '"Froggy — Bottom Center & Top Right"',
    note: 'Kifton shoots the eyes Kronk called, while immediately calling Froggy’s eyes.',
  },
  {
    step: '3',
    caller: 'Froggy',
    sees: 'Kronk’s lit eyes',
    calls: '"Kronk — Mid Left & Bottom Right"',
    note: 'Wait for confirmation before clearing the final eye to avoid triggering the wipe.',
  },
];

interface Props {
  ui: UiStrings;
}

export function EpoptesEyeHelper({ ui }: Props) {
  const [gridMode, setGridMode] = useState<'standard' | 'tilted'>('standard');
  const [triangleSide, setTriangleSide] = useState<'front' | 'back'>('front');
  const [chainIdx, setChainIdx] = useState(0);

  const activeCellsStandard = [true, false, true, false, true, false, false, true, false];
  const activeCellsTilted = [false, true, false, true, false, false, true, false, true];
  const cells = gridMode === 'standard' ? activeCellsStandard : activeCellsTilted;
  const labels = ['TL', 'TC', 'TR', 'ML', 'MC', 'MR', 'BL', 'BC', 'BR'];
  const currentStep = CHAIN_STEPS[chainIdx];

  return (
    <div className="rounded-2xl border border-[#D9AE62]/25 bg-[#131115] p-5 md:p-6">
      <div className="mb-5">
        <div className="flex items-center gap-2 text-[11px] font-mono-tech uppercase tracking-[0.18em] text-[#D9AE62] mb-1">
          <Sparkles className="w-3.5 h-3.5" />
          Interactive Tool · Epoptes
        </div>
        <h3 className="font-display text-lg md:text-xl font-semibold text-[#F3EDE2]">
          {ui.trackers.epoptesTitle}
        </h3>
        <p className="text-sm text-[#B2A796] mt-1">{ui.trackers.epoptesSubtitle}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Eye Grid Comparison */}
        <div className="rounded-xl border border-[#D9AE62]/15 bg-[#0B0A0C] p-4">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-1.5 text-xs font-mono-tech uppercase tracking-wider text-[#B2A796]">
              <Eye className="w-3.5 h-3.5 text-[#D9AE62]" />
              Eye Filter Orientation
            </div>
            <div className="inline-flex rounded-lg border border-[#D9AE62]/20 bg-[#1A171C] p-0.5 text-xs">
              <button
                onClick={() => setGridMode('standard')}
                className={`px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer ${
                  gridMode === 'standard'
                    ? 'bg-[#D9AE62] text-[#0B0A0C]'
                    : 'text-[#B2A796] hover:text-[#F3EDE2]'
                }`}
              >
                {ui.trackers.epoptesGridStandard}
              </button>
              <button
                onClick={() => setGridMode('tilted')}
                className={`px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer ${
                  gridMode === 'tilted'
                    ? 'bg-[#D9AE62] text-[#0B0A0C]'
                    : 'text-[#B2A796] hover:text-[#F3EDE2]'
                }`}
              >
                {ui.trackers.epoptesGridTilted}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-center py-6">
            <div
              className={`grid grid-cols-3 gap-2.5 transition-transform duration-500 ${
                gridMode === 'tilted' ? '-rotate-12 scale-95' : 'rotate-0'
              }`}
            >
              {labels.map((lbl, idx) => {
                const lit = cells[idx];
                return (
                  <div
                    key={lbl}
                    className={`w-14 h-12 rounded-lg border flex flex-col items-center justify-center font-mono-tech text-[11px] font-semibold transition-all ${
                      lit
                        ? 'border-[#EAEFF7] bg-[#EAEFF7]/18 text-[#FFFFFF] shadow-[0_0_16px_rgba(234,239,247,0.22)]'
                        : 'border-[#D9AE62]/15 bg-[#1A171C] text-[#7E7467]'
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full mb-1 ${
                        lit ? 'bg-[#EAEFF7]' : 'bg-[#7E7467]/30'
                      }`}
                    />
                    {lbl}
                  </div>
                );
              })}
            </div>
          </div>
          <p className="text-xs text-[#7E7467] text-center">
            {gridMode === 'standard'
              ? 'Read Top/Mid/Bottom & Left/Right square to the shield.'
              : 'Outside-left shield sits tilted — mentally square the grid before calling.'}
          </p>
        </div>

        {/* Triangle Wipe Flip Helper */}
        <div className="rounded-xl border border-[#D9AE62]/15 bg-[#0B0A0C] p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-mono-tech uppercase tracking-wider text-[#B2A796] mb-3">
              <FlipHorizontal2 className="w-3.5 h-3.5 text-[#D9AE62]" />
              Triangle Wipe Flip Rule
            </div>

            <div className="grid grid-cols-2 gap-2 mb-4">
              <button
                onClick={() => setTriangleSide('front')}
                className={`rounded-lg border px-3 py-2 text-xs font-semibold text-left transition-all cursor-pointer ${
                  triangleSide === 'front'
                    ? 'border-[#47D18C]/60 bg-[#47D18C]/12 text-[#F3EDE2]'
                    : 'border-[#D9AE62]/15 bg-[#1A171C] text-[#B2A796] hover:text-[#F3EDE2]'
                }`}
              >
                {ui.trackers.epoptesFlipFront}
              </button>
              <button
                onClick={() => setTriangleSide('back')}
                className={`rounded-lg border px-3 py-2 text-xs font-semibold text-left transition-all cursor-pointer ${
                  triangleSide === 'back'
                    ? 'border-[#E04F44]/60 bg-[#E04F44]/12 text-[#F3EDE2]'
                    : 'border-[#D9AE62]/15 bg-[#1A171C] text-[#B2A796] hover:text-[#F3EDE2]'
                }`}
              >
                {ui.trackers.epoptesFlipBack}
              </button>
            </div>

            <div className="flex items-center gap-4 rounded-xl border border-[#D9AE62]/15 bg-[#1A171C] p-3.5">
              {/* Visual triangle */}
              <svg viewBox="0 0 80 70" className="w-20 h-16 shrink-0" aria-hidden="true">
                <polygon
                  points="40,6 74,62 6,62"
                  fill="rgba(217,174,98,0.08)"
                  stroke={triangleSide === 'front' ? '#47D18C' : '#E04F44'}
                  strokeWidth="2.5"
                />
                {triangleSide === 'front' && (
                  <circle cx="40" cy="40" r="5.5" fill="#EAEFF7" />
                )}
                <text
                  x="17"
                  y="56"
                  fontSize="9"
                  fill={triangleSide === 'front' ? '#B2A796' : '#F79A93'}
                  fontFamily="JetBrains Mono, monospace"
                >
                  {triangleSide === 'front' ? 'L' : 'R'}
                </text>
                <text
                  x="57"
                  y="56"
                  fontSize="9"
                  fill={triangleSide === 'front' ? '#B2A796' : '#F79A93'}
                  fontFamily="JetBrains Mono, monospace"
                >
                  {triangleSide === 'front' ? 'R' : 'L'}
                </text>
              </svg>
              <div>
                <div
                  className={`text-xs font-mono-tech uppercase tracking-wider font-semibold mb-1 ${
                    triangleSide === 'front' ? 'text-[#47D18C]' : 'text-[#E04F44]'
                  }`}
                >
                  {triangleSide === 'front' ? 'Direct Read' : 'Invert L ↔ R'}
                </div>
                <p className="text-sm text-[#F3EDE2] leading-snug">
                  {triangleSide === 'front'
                    ? ui.trackers.epoptesFlipFrontDesc
                    : ui.trackers.epoptesFlipBackDesc}
                </p>
              </div>
            </div>
          </div>

          {/* Callout Chain Example Stepper */}
          <div className="mt-4 pt-4 border-t border-[#D9AE62]/15">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-mono-tech uppercase tracking-wider text-[#D9AE62]">
                {ui.trackers.epoptesChainTitle}
              </span>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setChainIdx((i) => (i - 1 + CHAIN_STEPS.length) % CHAIN_STEPS.length)}
                  className="p-1 rounded border border-[#D9AE62]/20 bg-[#1A171C] text-[#F3EDE2] hover:border-[#D9AE62]/60 cursor-pointer"
                  aria-label={ui.trackers.epoptesChainPrev}
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <span className="font-mono-tech text-[11px] text-[#B2A796] px-1.5">
                  {chainIdx + 1}/{CHAIN_STEPS.length}
                </span>
                <button
                  onClick={() => setChainIdx((i) => (i + 1) % CHAIN_STEPS.length)}
                  className="p-1 rounded border border-[#D9AE62]/20 bg-[#1A171C] text-[#F3EDE2] hover:border-[#D9AE62]/60 cursor-pointer"
                  aria-label={ui.trackers.epoptesChainNext}
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
            <div className="rounded-lg bg-[#1A171C] border border-[#D9AE62]/15 px-3 py-2.5">
              <div className="text-xs text-[#B2A796]">
                <span className="font-semibold text-[#F0CF8E]">{currentStep.caller}</span>{' '}
                looks at {currentStep.sees} →{' '}
                <span className="font-mono-tech text-[#F3EDE2]">{currentStep.calls}</span>
              </div>
              <div className="text-[11px] text-[#7E7467] mt-1">{currentStep.note}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
