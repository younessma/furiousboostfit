import { Loader2, MessageSquarePlus, RefreshCw } from 'lucide-react';
import type { Review } from '../../types/review';
import { ReviewCard } from './ReviewCard';

interface ReviewListProps {
  reviews: Review[];
  total: number;
  hasMore: boolean;
  isLoading: boolean;
  isLoadingMore: boolean;
  error: string | null;
  onRetry: () => void;
  onLoadMore: () => void;
}

export function ReviewList({
  reviews,
  total,
  hasMore,
  isLoading,
  isLoadingMore,
  error,
  onRetry,
  onLoadMore,
}: ReviewListProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" aria-busy="true">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="bg-[#23252A] border border-white/10 rounded-sm p-6 h-48 animate-pulse"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-white/10 rounded-sm" />
              <div className="space-y-2 flex-1">
                <div className="h-4 w-32 bg-white/10 rounded-sm" />
                <div className="h-3 w-24 bg-white/10 rounded-sm" />
              </div>
            </div>
            <div className="h-3 w-28 bg-white/10 rounded-sm mb-4" />
            <div className="space-y-2">
              <div className="h-3 w-full bg-white/10 rounded-sm" />
              <div className="h-3 w-5/6 bg-white/10 rounded-sm" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div
        role="alert"
        className="bg-[#23252A] border border-[#A67C52] rounded-sm p-8 text-center"
      >
        <p className="font-display text-2xl font-bold uppercase text-white mb-2">
          Chargement impossible
        </p>
        <p className="text-sm text-[#B8BCC4] mb-6">{error}</p>
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center gap-2 bg-[#8F6840] hover:bg-[#7A5735] text-white font-display text-sm font-bold uppercase tracking-wider px-5 py-2.5 rounded-sm transition-colors cursor-pointer"
        >
          <RefreshCw className="w-4 h-4" aria-hidden="true" />
          <span>Réessayer</span>
        </button>
      </div>
    );
  }

  if (reviews.length === 0) {
    return (
      <div className="bg-[#23252A] border border-white/10 rounded-sm p-10 text-center">
        <div className="w-12 h-12 mx-auto mb-4 bg-[#141518] border border-white/15 rounded-sm flex items-center justify-center">
          <MessageSquarePlus className="w-6 h-6 text-[#C49A6C]" aria-hidden="true" />
        </div>
        <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white mb-2">
          Aucun avis pour le moment
        </h3>
        <p className="text-sm text-[#B8BCC4] max-w-md mx-auto leading-relaxed">
          Soyez le premier membre à partager votre expérience sur la salle, nos équipements et
          l’accompagnement de nos coachs à Casablanca.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white">
          Témoignages récents
        </h3>
        <span className="text-xs font-medium text-[#B8BCC4] tabular-nums">
          Affichage de {reviews.length} sur {total} avis
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reviews.map((review, index) => (
          <ReviewCard key={review.id} review={review} index={index} />
        ))}
      </div>

      {hasMore && (
        <div className="mt-10 text-center">
          <button
            type="button"
            disabled={isLoadingMore}
            onClick={onLoadMore}
            className="inline-flex items-center justify-center gap-2.5 bg-[#23252A] hover:bg-[#8F6840] text-white border border-white/20 hover:border-[#A67C52] disabled:opacity-60 font-display text-sm font-bold uppercase tracking-wider px-7 py-3 rounded-sm transition-colors duration-200 cursor-pointer"
          >
            {isLoadingMore ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                <span>Chargement...</span>
              </>
            ) : (
              <span>Voir plus d’avis</span>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
