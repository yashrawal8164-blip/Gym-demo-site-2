import { useState } from 'react';
import { Dumbbell } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  fallbackLabel,
  loading = 'lazy',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-[#1c1c1c] text-[#A3A39E] border border-white/10 ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#252525] via-[#171717] to-[#111111] opacity-90" />
        <div className="relative z-10 flex flex-col items-center gap-2 px-4 text-center">
          <Dumbbell className="h-7 w-7 text-[#C6FF00]/70" strokeWidth={1.5} />
          <span className="font-display text-lg tracking-wider uppercase text-[#F5F5F2]/80">
            {fallbackLabel ?? 'IRONFORGE'}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#191919] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
