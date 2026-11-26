import type {
  CreateReviewPayload,
  CreateReviewResponse,
  ReviewsListResponse,
  ReviewStatsData,
} from '../types/review';

async function parseErrorMessage(response: Response, fallback: string): Promise<string> {
  try {
    const data = (await response.json()) as { error?: string };
    if (data && typeof data.error === 'string' && data.error.trim()) {
      return data.error;
    }
  } catch {
    // Ignore non-JSON error body
  }
  return fallback;
}

export async function fetchReviews(
  limit = 6,
  offset = 0
): Promise<ReviewsListResponse> {
  const params = new URLSearchParams({
    limit: String(limit),
    offset: String(offset),
  });
  const response = await fetch(`/api/reviews?${params.toString()}`, {
    method: 'GET',
    headers: { Accept: 'application/json' },
  });

  if (!response.ok) {
    throw new Error(
      await parseErrorMessage(response, 'Impossible de charger les avis clients.')
    );
  }

  return (await response.json()) as ReviewsListResponse;
}

export async function fetchReviewStats(): Promise<ReviewStatsData> {
  const response = await fetch('/api/reviews/stats', {
    method: 'GET',
    headers: { Accept: 'application/json' },
  });

  if (!response.ok) {
    throw new Error(
      await parseErrorMessage(response, 'Impossible de charger les statistiques des avis.')
    );
  }

  return (await response.json()) as ReviewStatsData;
}

export async function createReview(
  payload: CreateReviewPayload
): Promise<CreateReviewResponse> {
  const response = await fetch('/api/reviews', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(
      await parseErrorMessage(response, "Impossible de publier votre avis pour le moment.")
    );
  }

  return (await response.json()) as CreateReviewResponse;
}
