import { useState } from 'react';
import { HeartPulse } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SafeImage({ src, alt, className = '', fallbackTitle }: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#23252A] via-[#1A1B1E] to-[#141518] text-[#B8BCC4] p-6 text-center border border-white/10 ${className}`}
      >
        <HeartPulse className="w-8 h-8 text-[#C49A6C] mb-3" aria-hidden="true" />
        <span className="font-display text-lg uppercase tracking-wider text-white">
          {fallbackTitle || 'furiousboostfit'}
        </span>
        <span className="text-xs text-[#B8BCC4]/70 mt-1">Casablanca</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
