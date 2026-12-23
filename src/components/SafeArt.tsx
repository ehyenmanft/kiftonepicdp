import { useState } from 'react';

interface Props {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function SafeArt({ src, alt, className = '', fallbackLabel }: Props) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-[#1A171C] via-[#131115] to-[#0B0A0C] bg-vex-grid ${className}`}
        aria-label={alt}
      >
        {fallbackLabel && (
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#D9AE62]/45">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className={className}
      loading="lazy"
    />
  );
}
