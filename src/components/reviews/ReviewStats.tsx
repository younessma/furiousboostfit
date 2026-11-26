import { Star } from 'lucide-react';
import type { ReviewStatsData } from '../../types/review';
import { StarRating } from './StarRating';

interface ReviewStatsProps {
  stats: ReviewStatsData;
  isLoading: boolean;
}

const STAR_LEVELS = [5, 4, 3, 2, 1] as const;

export function ReviewStats({ stats, isLoading }: ReviewStatsProps) {
  const { averageRating, totalReviews, distribution } = stats;

  return (
    <div className="bg-[#23252A] border border-white/10 rounded-sm p-6 sm:p-8 flex flex-col justify-between h-full">
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-[#C49A6C] mb-2">
          Satisfaction membres
        </p>
        <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white mb-6">
          NOTE GLOBALE DU CLUB
        </h3>

        {/* Average Rating & Total Count */}
        <div className="flex flex-wrap items-center gap-6 pb-6 border-b border-white/10">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-5xl sm:text-6xl font-extrabold tabular-nums text-white leading-none">
              {isLoading ? '—' : totalReviews > 0 ? averageRating.toFixed(1) : '0.0'}
            </span>
            <span className="font-display text-2xl font-bold text-[#B8BCC4] tabular-nums">
              / 5
            </span>
          </div>

          <div className="space-y-1.5">
            <StarRating rating={totalReviews > 0 ? averageRating : 0} size="md" />
            <p className="text-sm text-[#B8BCC4] tabular-nums">
              {isLoading
                ? 'Chargement des statistiques...'
                : totalReviews === 0
                  ? 'Aucun avis enregistré'
                  : `${totalReviews} avis client${totalReviews > 1 ? 's' : ''}`}
            </p>
          </div>
        </div>

        {/* 1-5 Star Distribution Bars */}
        <div className="pt-6 space-y-3" aria-label="Répartition des notes de 1 à 5 étoiles">
          {STAR_LEVELS.map((star) => {
            const count = distribution[star] ?? 0;
            const percentage =
              totalReviews > 0 ? Math.round((count / totalReviews) * 100) : 0;

            return (
              <div key={star} className="flex items-center gap-3 text-xs sm:text-sm">
                <div className="w-12 flex items-center gap-1 text-white font-semibold tabular-nums shrink-0">
                  <span>{star}</span>
                  <Star
                    className="w-3.5 h-3.5 text-[#C49A6C] fill-[#C49A6C]"
                    aria-hidden="true"
                  />
                </div>

                <div
                  className="flex-1 h-2.5 bg-[#141518] border border-white/10 rounded-sm overflow-hidden"
                  role="progressbar"
                  aria-valuenow={percentage}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${star} étoiles : ${count} avis (${percentage}%)`}
                >
                  <div
                    className="h-full bg-[#8F6840] transition-[width] duration-500 ease-out"
                    style={{ width: `${percentage}%` }}
                  />
                </div>

                <span className="w-16 text-right text-xs text-[#B8BCC4] tabular-nums shrink-0">
                  {count} ({percentage}%)
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <p className="mt-8 pt-5 border-t border-white/10 text-xs text-[#B8BCC4] leading-relaxed">
        La moyenne et la répartition sont calculées automatiquement à partir des avis enregistrés
        dans la base de données du club.
      </p>
    </div>
  );
}
