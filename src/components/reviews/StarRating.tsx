import { useState } from 'react';
import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  interactive?: boolean;
  onChange?: (value: number) => void;
  size?: 'sm' | 'md' | 'lg';
  ariaLabel?: string;
}

const SIZE_CLASSES = {
  sm: 'w-4 h-4',
  md: 'w-5 h-5',
  lg: 'w-6 h-6',
};

const RATING_LABELS: Record<number, string> = {
  1: 'Décevant',
  2: 'Moyen',
  3: 'Satisfaisant',
  4: 'Très bien',
  5: 'Excellent',
};

export function StarRating({
  rating,
  interactive = false,
  onChange,
  size = 'md',
  ariaLabel = 'Note sur 5 étoiles',
}: StarRatingProps) {
  const [hoverValue, setHoverValue] = useState<number | null>(null);
  const iconSize = SIZE_CLASSES[size];
  const displayRating = interactive && hoverValue !== null ? hoverValue : rating;

  if (!interactive) {
    return (
      <div
        className="inline-flex items-center gap-1"
        role="img"
        aria-label={`${rating.toFixed(1).replace(/\.0$/, '')} sur 5 étoiles`}
      >
        {[1, 2, 3, 4, 5].map((starIndex) => {
          const fillRatio = Math.max(0, Math.min(1, displayRating - (starIndex - 1)));
          const fillPercent = Math.round(fillRatio * 100);

          return (
            <span key={starIndex} className="relative inline-block shrink-0">
              <Star
                className={`${iconSize} text-white/20`}
                strokeWidth={1.75}
                aria-hidden="true"
              />
              {fillPercent > 0 && (
                <span
                  className="absolute inset-0 overflow-hidden"
                  style={{ width: `${fillPercent}%` }}
                >
                  <Star
                    className={`${iconSize} text-[#C49A6C] fill-[#C49A6C]`}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </span>
              )}
            </span>
          );
        })}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div
        role="radiogroup"
        aria-label={ariaLabel}
        onMouseLeave={() => setHoverValue(null)}
        className="inline-flex items-center gap-1.5"
      >
        {[1, 2, 3, 4, 5].map((starIndex) => {
          const isFilled = starIndex <= displayRating;
          const isChecked = rating === starIndex;

          return (
            <button
              key={starIndex}
              type="button"
              role="radio"
              aria-checked={isChecked}
              aria-label={`${starIndex} étoile${starIndex > 1 ? 's' : ''} — ${RATING_LABELS[starIndex]}`}
              onMouseEnter={() => setHoverValue(starIndex)}
              onClick={() => onChange?.(starIndex)}
              className="w-10 h-10 flex items-center justify-center bg-[#141518] border border-white/10 hover:border-[#A67C52] rounded-sm transition-transform duration-150 hover:scale-105 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#A67C52]"
            >
              <Star
                className={`${iconSize} transition-colors duration-150 ${
                  isFilled
                    ? 'text-[#C49A6C] fill-[#C49A6C]'
                    : 'text-white/25'
                }`}
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>

      {displayRating > 0 && (
        <span className="text-xs font-semibold uppercase tracking-wider text-[#B8BCC4] tabular-nums">
          {displayRating}/5 · {RATING_LABELS[displayRating]}
        </span>
      )}
    </div>
  );
}
