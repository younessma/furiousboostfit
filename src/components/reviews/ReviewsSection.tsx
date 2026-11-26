import { useCallback, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { fetchReviews, fetchReviewStats } from '../../services/reviewsApi';
import type { Review, ReviewStatsData } from '../../types/review';
import { ReviewForm } from './ReviewForm';
import { ReviewList } from './ReviewList';
import { ReviewStats } from './ReviewStats';

const PAGE_SIZE = 6;

const INITIAL_STATS: ReviewStatsData = {
  averageRating: 0,
  totalReviews: 0,
  distribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
};

export function ReviewsSection() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [hasMore, setHasMore] = useState<boolean>(false);
  const [stats, setStats] = useState<ReviewStatsData>(INITIAL_STATS);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const loadInitialData = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const [reviewsData, statsData] = await Promise.all([
        fetchReviews(PAGE_SIZE, 0),
        fetchReviewStats(),
      ]);
      setReviews(reviewsData.reviews);
      setTotal(reviewsData.total);
      setHasMore(reviewsData.hasMore);
      setStats(statsData);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Impossible de charger les avis clients.'
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadInitialData();
  }, [loadInitialData]);

  const handleLoadMore = async () => {
    if (isLoadingMore || !hasMore) return;
    setIsLoadingMore(true);
    try {
      const nextPage = await fetchReviews(PAGE_SIZE, reviews.length);
      setReviews((prev) => {
        const existingIds = new Set(prev.map((item) => item.id));
        const uniqueNew = nextPage.reviews.filter((item) => !existingIds.has(item.id));
        return [...prev, ...uniqueNew];
      });
      setTotal(nextPage.total);
      setHasMore(nextPage.hasMore);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Impossible de charger davantage d'avis."
      );
    } finally {
      setIsLoadingMore(false);
    }
  };

  const handleReviewCreated = (createdReview: Review) => {
    setReviews((prev) => [createdReview, ...prev]);
    setTotal((prev) => prev + 1);
    void fetchReviewStats()
      .then((freshStats) => setStats(freshStats))
      .catch(() => {
        // Fallback incremental stats if stats endpoint momentarily fails
        setStats((prev) => {
          const nextTotal = prev.totalReviews + 1;
          const star = createdReview.rating as keyof ReviewStatsData['distribution'];
          const nextDist = {
            ...prev.distribution,
            [star]: (prev.distribution[star] ?? 0) + 1,
          };
          const sum =
            nextDist[1] * 1 +
            nextDist[2] * 2 +
            nextDist[3] * 3 +
            nextDist[4] * 4 +
            nextDist[5] * 5;
          return {
            totalReviews: nextTotal,
            averageRating: Math.round((sum / nextTotal) * 10) / 10,
            distribution: nextDist,
          };
        });
      });
  };

  return (
    <section
      id="avis"
      className="py-20 lg:py-28 bg-[#1A1B1E] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-12"
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-[#C49A6C] mb-3">
            Avis Clients · Communauté
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-white [text-wrap:balance] mb-4">
            AVIS DE NOS MEMBRES
          </h2>
          <p className="text-base sm:text-lg text-[#B8BCC4] leading-relaxed">
            « Votre expérience compte. Découvrez les avis de notre communauté et partagez le
            vôtre. »
          </p>
        </motion.div>

        {/* Stats & Review Form Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-14">
          <div className="lg:col-span-5">
            <ReviewStats stats={stats} isLoading={isLoading} />
          </div>
          <div className="lg:col-span-7">
            <ReviewForm onReviewCreated={handleReviewCreated} />
          </div>
        </div>

        {/* Review Cards Grid & Pagination */}
        <ReviewList
          reviews={reviews}
          total={total}
          hasMore={hasMore}
          isLoading={isLoading}
          isLoadingMore={isLoadingMore}
          error={error}
          onRetry={() => void loadInitialData()}
          onLoadMore={() => void handleLoadMore()}
        />
      </div>
    </section>
  );
}
