import { useEffect, useState } from 'react';
import { Play, Pause, Layers, Sparkles } from 'lucide-react';
import type { UiStrings } from '../../types';
import { SafeArt } from '../SafeArt';

const ORDERS = ['RBW', 'RWB', 'BRW', 'BWR', 'WRB', 'WBR'] as const;
type OrderKey = (typeof ORDERS)[number];

const CHRONON_STYLE: Record<'R' | 'B' | 'W', { hex: string; bg: string }> = {
  R: { hex: '#E04F44', bg: 'rgba(224,79,68,0.16)' },
  W: { hex: '#EAEFF7', bg: 'rgba(234,239,247,0.14)' },
  B: { hex: '#4C8DF6', bg: 'rgba(76,141,246,0.16)' },
};

interface Props {
  ui: UiStrings;
}

export function IatrosRotationMapper({ ui }: Props) {
  const [order, setOrder] = useState<OrderKey>('RBW');
  const [playing, setPlaying] = useState(false);
  const [beat, setBeat] = useState(0);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setBeat((b) => (b + 1) % 4);
    }, 850);
    return () => window.clearInterval(timer);
  }, [playing]);

  const tierLabels: Record<'R' | 'W' | 'B', string> = {
    R: ui.trackers.iatrosTierBottom,
    W: ui.trackers.iatrosTierMiddle,
    B: ui.trackers.iatrosTierTop,
  };

  const letters = order.split('') as ('R' | 'B' | 'W')[];
  const dunks = [
    ...letters.map((c, idx) => ({ num: idx + 1, player: idx % 2 === 0 ? 'P1' : 'P2', color: c })),
    ...letters.map((c, idx) => ({
      num: idx + 4,
      player: (idx + 3) % 2 === 0 ? 'P1' : 'P2',
      color: c,
    })),
  ];

  const beats = ['3', '2', '1', ui.trackers.iatrosBeatHit];

  return (
    <div className="rounded-2xl border border-[#D9AE62]/25 bg-[#131115] overflow-hidden">
      {/* Studio-lit Chronon Triad Legend Banner */}
      <div className="relative h-20 sm:h-24 w-full border-b border-[#D9AE62]/15 bg-[#0B0A0C] overflow-hidden">
        <SafeArt
          src="./art/art-chronon-triad.png"
          alt={ui.trackers.iatrosTriadAlt}
          className="w-full h-full object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#131115] via-[#131115]/45 to-[#0B0A0C]/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0A0C]/80 via-transparent to-[#0B0A0C]/80" />
        <div className="absolute bottom-2.5 left-5 right-5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-[11px] font-mono-tech uppercase tracking-[0.18em] text-[#D9AE62]">
            <Sparkles className="w-3.5 h-3.5" />
            {ui.trackers.iatrosBadge}
          </div>
          <div className="hidden sm:flex items-center gap-3 text-[10px] font-mono-tech uppercase tracking-wider">
            <span className="inline-flex items-center gap-1.5 text-[#F79A93]">
              <span className="w-2 h-2 rounded-full bg-[#E04F44]" />
              {ui.trackers.iatrosLegendBottom}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#FFFFFF]">
              <span className="w-2 h-2 rounded-full bg-[#EAEFF7]" />
              {ui.trackers.iatrosLegendMiddle}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#9AC0FC]">
              <span className="w-2 h-2 rounded-full bg-[#4C8DF6]" />
              {ui.trackers.iatrosLegendTop}
            </span>
          </div>
        </div>
      </div>

      <div className="p-5 md:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
          <div>
            <h3 className="font-display text-lg md:text-xl font-semibold text-[#F3EDE2]">
              {ui.trackers.iatrosTitle}
            </h3>
            <p className="text-sm text-[#B2A796] mt-1">{ui.trackers.iatrosSubtitle}</p>
          </div>
        </div>

        {/* Order Selector */}
        <div className="mb-5">
          <div className="text-xs font-mono-tech uppercase tracking-wider text-[#B2A796] mb-2">
            {ui.trackers.iatrosOrderLabel}
          </div>
          <div className="flex flex-wrap gap-2">
            {ORDERS.map((ord) => (
              <button
                key={ord}
                onClick={() => setOrder(ord)}
                className={`rounded-lg border px-3.5 py-2 font-mono-tech text-xs font-bold tracking-widest transition-all cursor-pointer ${
                  order === ord
                    ? 'border-[#D9AE62] bg-[#D9AE62] text-[#0B0A0C] shadow-[0_0_16px_rgba(217,174,98,0.28)]'
                    : 'border-[#D9AE62]/20 bg-[#1A171C] text-[#F3EDE2] hover:border-[#D9AE62]/50'
                }`}
              >
                {ord}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Alternating 2-Player Dunk Sequence */}
          <div className="lg:col-span-5 rounded-xl border border-[#D9AE62]/15 bg-[#0B0A0C] p-4">
            <div className="text-xs font-mono-tech uppercase tracking-wider text-[#D9AE62] mb-3">
              {ui.trackers.iatrosDunkTitle} ({order})
            </div>
            <div className="grid grid-cols-3 gap-2">
              {dunks.map((d) => {
                const info = CHRONON_STYLE[d.color];
                return (
                  <div
                    key={d.num}
                    className="rounded-lg border px-2.5 py-2 text-center"
                    style={{ borderColor: `${info.hex}66`, backgroundColor: info.bg }}
                  >
                    <div className="font-mono-tech text-[10px] text-[#B2A796]">
                      #{d.num} · {d.player}
                    </div>
                    <div
                      className="font-mono-tech text-sm font-bold mt-0.5"
                      style={{ color: info.hex }}
                    >
                      {d.color}
                    </div>
                  </div>
                );
              })}
            </div>
            <p className="text-[11px] text-[#7E7467] mt-3">
              {ui.trackers.iatrosDunkNote.replace('{order}', order)}
            </p>
          </div>

          {/* Tower Level Decoder */}
          <div className="lg:col-span-3 rounded-xl border border-[#D9AE62]/15 bg-[#0B0A0C] p-4">
            <div className="flex items-center gap-1.5 text-xs font-mono-tech uppercase tracking-wider text-[#D9AE62] mb-3">
              <Layers className="w-3.5 h-3.5" />
              {ui.trackers.iatrosTowerTitle}
            </div>
            <div className="space-y-2">
              {(['B', 'W', 'R'] as const).map((tier) => {
                const info = CHRONON_STYLE[tier];
                return (
                  <div
                    key={tier}
                    className="rounded-lg border px-3 py-2 flex items-center justify-between"
                    style={{ borderColor: `${info.hex}55`, backgroundColor: info.bg }}
                  >
                    <span className="font-mono-tech text-xs font-bold" style={{ color: info.hex }}>
                      {tierLabels[tier]}
                    </span>
                    <span className="text-xs text-[#F3EDE2]">{tier}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Animated 4-Box Diastole Beat Pulse */}
          <div className="lg:col-span-4 rounded-xl border border-[#D9AE62]/15 bg-[#0B0A0C] p-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono-tech uppercase tracking-wider text-[#47D18C]">
                  {ui.trackers.iatrosBeatTitle}
                </span>
                <button
                  onClick={() => {
                    if (!playing) setBeat(0);
                    setPlaying((p) => !p);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#47D18C]/40 bg-[#47D18C]/10 px-2.5 py-1 text-[11px] font-medium text-[#B8F5D4] hover:bg-[#47D18C]/20 cursor-pointer"
                >
                  {playing ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                  {playing ? ui.trackers.iatrosBeatPause : ui.trackers.iatrosBeatPlay}
                </button>
              </div>

              <div className="grid grid-cols-4 gap-2 my-3">
                {beats.map((label, idx) => {
                  const isActive = playing && beat === idx;
                  const isHit = idx === 3;
                  return (
                    <div
                      key={idx}
                      className={`h-16 rounded-lg border flex items-center justify-center text-center p-1 font-mono-tech text-[11px] font-bold transition-all duration-150 ${
                        isActive
                          ? isHit
                            ? 'border-[#47D18C] bg-[#47D18C]/25 text-[#FFFFFF] scale-105 animate-beat-hit'
                            : 'border-[#D9AE62] bg-[#D9AE62]/20 text-[#F0CF8E] scale-105'
                          : isHit
                            ? 'border-[#47D18C]/35 bg-[#47D18C]/5 text-[#47D18C]'
                            : 'border-[#D9AE62]/15 bg-[#1A171C] text-[#7E7467]'
                      }`}
                    >
                      {label}
                    </div>
                  );
                })}
              </div>
            </div>

            <p className="text-[11px] text-[#7E7467]">{ui.trackers.iatrosBeatNote}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
