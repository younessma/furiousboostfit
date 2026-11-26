import { motion } from 'motion/react';
import type { Review } from '../../types/review';
import { StarRating } from './StarRating';

interface ReviewCardProps {
  review: Review;
  index: number;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'FB';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function formatFrenchDate(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return isoDate;
  }
  return new Intl.DateTimeFormat('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(parsed);
}

export function ReviewCard({ review, index }: ReviewCardProps) {
  const initials = getInitials(review.userName);
  const formattedDate = formatFrenchDate(review.createdAt);

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay: Math.min(index, 5) * 0.05,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group bg-[#23252A] border border-white/10 hover:border-[#A67C52] rounded-sm p-6 flex flex-col justify-between transition-colors duration-200"
    >
      <div>
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex items-center gap-3 min-w-0">
            <div
              aria-hidden="true"
              className="w-10 h-10 bg-[#141518] border border-white/15 group-hover:border-[#A67C52] rounded-sm flex items-center justify-center font-display text-sm font-bold tracking-wider text-white shrink-0 transition-colors duration-200"
            >
              {initials}
            </div>
            <div className="min-w-0">
              <h4 className="font-display text-xl font-bold uppercase tracking-wide text-white truncate">
                {review.userName}
              </h4>
              <time
                dateTime={review.createdAt}
                className="block text-xs text-[#B8BCC4]"
              >
                {formattedDate}
              </time>
            </div>
          </div>

          <span className="text-xs font-bold tabular-nums text-[#B8BCC4] shrink-0">
            {review.rating}/5
          </span>
        </div>

        <div className="mb-4">
          <StarRating rating={review.rating} size="sm" />
        </div>

        <p className="text-sm text-[#B8BCC4] leading-relaxed whitespace-pre-line break-words">
          {review.comment}
        </p>
      </div>
    </motion.article>
  );
}
