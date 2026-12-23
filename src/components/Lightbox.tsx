import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { UiStrings } from '../types';

interface Props {
  src: string | null;
  caption?: string;
  ui: UiStrings;
  onClose: () => void;
}

export function Lightbox({ src, caption, ui, onClose }: Props) {
  useEffect(() => {
    if (!src) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [src, onClose]);

  if (!src) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 sm:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={ui.lightbox.captionLabel}
    >
      <button
        onClick={onClose}
        className="absolute top-4 right-4 rounded-full border border-[#D9AE62]/35 bg-[#131115] p-2.5 text-[#F3EDE2] hover:border-[#F0CF8E] hover:text-[#F0CF8E] transition-colors cursor-pointer"
        aria-label={ui.lightbox.close}
      >
        <X className="w-5 h-5" />
      </button>

      <div
        className="max-w-5xl w-full flex flex-col items-center gap-3"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={src}
          alt={caption || ui.lightbox.captionLabel}
          className="max-h-[82vh] w-auto max-w-full rounded-xl border border-[#D9AE62]/25 shadow-2xl"
        />
        {caption && (
          <p className="text-center text-sm text-[#D8CFC0] max-w-2xl px-4">
            {caption}
          </p>
        )}
      </div>
    </div>
  );
}
