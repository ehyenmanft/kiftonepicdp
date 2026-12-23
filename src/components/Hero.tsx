import { useState } from 'react';
import { ArrowRight, Compass, User, Palette, Users, Code2 } from 'lucide-react';
import type { GuideContent, UiStrings } from '../types';

interface Props {
  content: GuideContent;
  ui: UiStrings;
}

export function Hero({ content, ui }: Props) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#D9AE62]/15 bg-[#0B0A0C]"
    >
      {/* Full-bleed Hero Artwork */}
      <div className="absolute inset-0">
        {!imgFailed ? (
          <img
            src="./art/hero-desert-perpetual.png"
            alt=""
            aria-hidden="true"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-center opacity-55"
          />
        ) : (
          <div className="w-full h-full bg-vex-grid opacity-70" />
        )}
        {/* Atmospheric obsidian gradients */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0A0C] via-[#0B0A0C]/80 to-[#0B0A0C]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A0C] via-transparent to-[#0B0A0C]/65" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-14 md:pt-24 md:pb-20">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 rounded-full border border-[#D9AE62]/30 bg-[#131115]/80 backdrop-blur px-3.5 py-1.5 mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-[#D9AE62]" />
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#F0CF8E]">
            {ui.hero.eyebrow}
          </span>
        </div>

        {/* Display Title */}
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] text-[#F3EDE2] max-w-3xl leading-[1.06]">
          {content.meta.title}
        </h1>

        <p className="mt-5 text-base sm:text-lg text-[#B2A796] max-w-2xl leading-relaxed">
          {content.meta.subtitle}
        </p>

        {/* Credits Strip */}
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#B2A796]">
          <span className="inline-flex items-center gap-1.5">
            <User className="w-3.5 h-3.5 text-[#D9AE62]" />
            {ui.hero.writtenBy}{' '}
            <strong className="text-[#F3EDE2] font-semibold">{content.meta.author}</strong>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Palette className="w-3.5 h-3.5 text-[#D9AE62]" />
            {ui.hero.graphicsBy}{' '}
            <strong className="text-[#F3EDE2] font-semibold">{content.meta.graphicsBy}</strong>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Code2 className="w-3.5 h-3.5 text-[#D9AE62]" />
            {ui.hero.webBy}{' '}
            <strong className="text-[#F0CF8E] font-semibold">Ehyenma.nft</strong>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-[#D9AE62]" />
            {ui.hero.shoutouts}:{' '}
            <span className="text-[#F3EDE2]">{content.meta.shoutouts.join(', ')}</span>
          </span>
        </div>

        {/* CTAs */}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#agraios"
            className="inline-flex items-center gap-2 rounded-xl bg-[#D9AE62] px-5 py-3 text-sm font-semibold text-[#0B0A0C] hover:bg-[#F0CF8E] transition-colors shadow-[0_0_24px_rgba(217,174,98,0.2)]"
          >
            {ui.hero.primaryCta}
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#koregos"
            className="inline-flex items-center gap-2 rounded-xl border border-[#D9AE62]/35 bg-[#131115]/85 backdrop-blur px-5 py-3 text-sm font-medium text-[#F3EDE2] hover:border-[#D9AE62]/70 hover:bg-[#1A171C] transition-colors"
          >
            <Compass className="w-4 h-4 text-[#D9AE62]" />
            {ui.hero.secondaryCta}
          </a>
        </div>

        {/* 4 Quick Stat Cards */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 max-w-4xl">
          {content.meta.quickStats.map((stat, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-[#D9AE62]/20 bg-[#131115]/80 backdrop-blur-md px-4 py-4 hover:border-[#D9AE62]/45 transition-colors"
            >
              <div className="font-mono-tech text-2xl sm:text-3xl font-bold text-[#F0CF8E]">
                {stat.value}
              </div>
              <div className="text-xs text-[#B2A796] mt-1 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
