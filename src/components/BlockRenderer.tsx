import {
  AlertTriangle,
  Bug,
  Info,
  Lightbulb,
  CheckCircle2,
  XCircle,
  ZoomIn,
  MessageSquareQuote,
  ImageOff,
} from 'lucide-react';
import type { ContentBlock, UiStrings } from '../types';
import { DOC_IMAGES } from '../i18n';

interface Props {
  blocks: ContentBlock[];
  ui: UiStrings;
  onOpenLightbox: (src: string, caption?: string) => void;
}

const CALLOUT_STYLES = {
  info: {
    border: 'border-[#4C8DF6]/35',
    bg: 'bg-[#4C8DF6]/8',
    icon: Info,
    iconColor: 'text-[#4C8DF6]',
    titleColor: 'text-[#9AC0FC]',
  },
  warning: {
    border: 'border-[#E04F44]/40',
    bg: 'bg-[#E04F44]/9',
    icon: AlertTriangle,
    iconColor: 'text-[#E04F44]',
    titleColor: 'text-[#F79A93]',
  },
  bug: {
    border: 'border-[#D9AE62]/45',
    bg: 'bg-[#D9AE62]/10',
    icon: Bug,
    iconColor: 'text-[#F0CF8E]',
    titleColor: 'text-[#F0CF8E]',
  },
  tip: {
    border: 'border-[#47D18C]/35',
    bg: 'bg-[#47D18C]/8',
    icon: Lightbulb,
    iconColor: 'text-[#47D18C]',
    titleColor: 'text-[#B8F5D4]',
  },
  example: {
    border: 'border-[#D9AE62]/25',
    bg: 'bg-[#1A171C]',
    icon: MessageSquareQuote,
    iconColor: 'text-[#D9AE62]',
    titleColor: 'text-[#F0CF8E]',
  },
};

export function BlockRenderer({ blocks, ui, onOpenLightbox }: Props) {
  return (
    <div className="space-y-4">
      {blocks.map((block, idx) => {
        switch (block.type) {
          case 'paragraph':
            return (
              <p
                key={idx}
                className="text-[15.5px] leading-[1.68] text-[#D8CFC0]"
              >
                {block.text}
              </p>
            );

          case 'heading': {
            if (block.level === 2) {
              return (
                <h3
                  key={idx}
                  className="font-display text-2xl font-bold text-[#F3EDE2] pt-4 pb-1 border-b border-[#D9AE62]/15"
                >
                  {block.text}
                </h3>
              );
            }
            if (block.level === 4) {
              return (
                <h5
                  key={idx}
                  className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#D9AE62] pt-3"
                >
                  {block.text}
                </h5>
              );
            }
            return (
              <h4
                key={idx}
                className="font-display text-lg sm:text-xl font-semibold text-[#F3EDE2] pt-3"
              >
                {block.text}
              </h4>
            );
          }

          case 'list': {
            const ListTag = block.ordered ? 'ol' : 'ul';
            return (
              <ListTag
                key={idx}
                className={`space-y-2 pl-5 text-[15px] leading-[1.65] text-[#D8CFC0] ${
                  block.ordered ? 'list-decimal marker:text-[#D9AE62] marker:font-mono-tech' : 'list-disc marker:text-[#D9AE62]'
                }`}
              >
                {block.items.map((item, i) => (
                  <li key={i} className="pl-1">
                    {item}
                  </li>
                ))}
              </ListTag>
            );
          }

          case 'callout': {
            const style = CALLOUT_STYLES[block.variant] ?? CALLOUT_STYLES.info;
            const Icon = style.icon;
            return (
              <div
                key={idx}
                className={`rounded-xl border ${style.border} ${style.bg} p-4 sm:p-5`}
              >
                <div className="flex items-start gap-3">
                  <Icon className={`w-5 h-5 shrink-0 mt-0.5 ${style.iconColor}`} />
                  <div className="min-w-0 flex-1 space-y-2">
                    {block.title && (
                      <div className={`font-display text-sm sm:text-base font-semibold ${style.titleColor}`}>
                        {block.title}
                      </div>
                    )}
                    {block.body && (
                      <p className="text-sm leading-relaxed text-[#E3DACB]">{block.body}</p>
                    )}
                    {block.items && block.items.length > 0 && (
                      <ul className="space-y-1.5 pl-4 list-disc text-sm text-[#E3DACB] marker:text-[#D9AE62]">
                        {block.items.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            );
          }

          case 'comparison':
            return (
              <div key={idx} className="grid grid-cols-1 md:grid-cols-2 gap-3.5 my-2">
                <div className="rounded-xl border border-[#47D18C]/30 bg-[#47D18C]/6 p-4">
                  <div className="flex items-center gap-2 font-display text-sm font-semibold text-[#47D18C] mb-2.5">
                    <CheckCircle2 className="w-4 h-4" />
                    {block.doTitle || ui.encounter.doLabel}
                  </div>
                  <ul className="space-y-1.5 text-sm text-[#E3DACB]">
                    {block.doItems.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[#47D18C] font-bold">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-[#E04F44]/30 bg-[#E04F44]/6 p-4">
                  <div className="flex items-center gap-2 font-display text-sm font-semibold text-[#E04F44] mb-2.5">
                    <XCircle className="w-4 h-4" />
                    {block.dontTitle || ui.encounter.dontLabel}
                  </div>
                  <ul className="space-y-1.5 text-sm text-[#E3DACB]">
                    {block.dontItems.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[#E04F44] font-bold">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );

          case 'steps':
            return (
              <div key={idx} className="rounded-xl border border-[#D9AE62]/18 bg-[#0B0A0C] p-4 sm:p-5">
                {block.title && (
                  <div className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#D9AE62] mb-3.5">
                    {block.title}
                  </div>
                )}
                <div className="space-y-3">
                  {block.steps.map((step, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-7 h-7 rounded-lg border border-[#D9AE62]/40 bg-[#1A171C] flex items-center justify-center font-mono-tech text-xs font-bold text-[#F0CF8E] shrink-0">
                        {step.label}
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-[#F3EDE2]">{step.title}</div>
                        <p className="text-sm text-[#B2A796] mt-0.5 leading-relaxed">
                          {step.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );

          case 'table':
            return (
              <div
                key={idx}
                className="overflow-x-auto rounded-xl border border-[#D9AE62]/20 bg-[#0B0A0C]"
              >
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-[#D9AE62]/20 bg-[#1A171C]">
                      {block.headers.map((h, i) => (
                        <th
                          key={i}
                          className="px-4 py-3 font-mono-tech text-[11px] uppercase tracking-wider text-[#F0CF8E] whitespace-nowrap"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#D9AE62]/10">
                    {block.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-[#131115] transition-colors">
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="px-4 py-2.5 text-[#D8CFC0]">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );

          case 'image': {
            const entry = DOC_IMAGES[String(block.imgIndex)];
            if (!entry) {
              return (
                <div
                  key={idx}
                  className="rounded-xl border border-dashed border-[#D9AE62]/25 bg-[#0B0A0C]/60 px-4 py-5 flex items-center gap-3 text-xs text-[#7E7467]"
                >
                  <ImageOff className="w-4 h-4 shrink-0 text-[#D9AE62]/50" />
                  <span>{block.caption || ui.encounter.diagramMissing}</span>
                </div>
              );
            }
            const caption = block.caption || entry.alt;
            return (
              <figure
                key={idx}
                className="group rounded-xl border border-[#D9AE62]/20 bg-[#0B0A0C] overflow-hidden max-w-3xl"
              >
                <button
                  onClick={() => onOpenLightbox(entry.src, caption)}
                  className="relative block w-full text-left cursor-zoom-in overflow-hidden"
                  aria-label={ui.encounter.clickToEnlarge}
                >
                  <img
                    src={entry.src}
                    alt={caption || ui.lightbox.captionLabel}
                    loading="lazy"
                    className="w-full h-auto max-h-[460px] object-contain bg-[#0B0A0C] mx-auto group-hover:opacity-95 transition-opacity"
                  />
                  <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-lg border border-[#D9AE62]/30 bg-[#0B0A0C]/85 px-2.5 py-1 text-[11px] font-mono-tech text-[#F0CF8E] opacity-80 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="w-3.5 h-3.5" />
                    {ui.encounter.clickToEnlarge}
                  </span>
                </button>
                {caption && (
                  <figcaption className="px-4 py-2.5 text-xs text-[#B2A796] border-t border-[#D9AE62]/12 bg-[#131115]">
                    {caption}
                  </figcaption>
                )}
              </figure>
            );
          }

          default:
            return null;
        }
      })}
    </div>
  );
}
