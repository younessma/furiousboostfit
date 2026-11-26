export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface RatingDistribution {
  1: number;
  2: number;
  3: number;
  4: number;
  5: number;
}

export interface ReviewStatsData {
  averageRating: number;
  totalReviews: number;
  distribution: RatingDistribution;
}

export interface ReviewsListResponse {
  reviews: Review[];
  total: number;
  hasMore: boolean;
}

export interface CreateReviewPayload {
  userName: string;
  rating: number;
  comment: string;
}

export interface CreateReviewResponse {
  review: Review;
  message: string;
}
