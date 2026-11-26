import crypto from 'node:crypto';
import { Router, type Request, type Response } from 'express';
import { db } from '../db.ts';
import type { RatingDistribution, Review, ReviewStatsData } from '../../src/types/review.ts';

const router = Router();

// Lightweight in-memory rate limiting for POST /api/reviews
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 15;
const postRateTracker = new Map<string, { count: number; resetAt: number }>();

function checkPostRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = postRateTracker.get(ip);
  if (!entry || now > entry.resetAt) {
    postRateTracker.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    return false;
  }
  entry.count += 1;
  return true;
}

function sanitizeText(raw: string): string {
  // Strip ASCII control characters except standard newline/tab, collapse excess spaces
  return raw
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim();
}

function containsUnsafeMarkup(value: string): boolean {
  return /<[^>]*>|javascript:|data:text\/html/i.test(value);
}

const selectReviewsStmt = db.prepare(`
  SELECT id, userName, rating, comment, createdAt
  FROM reviews
  ORDER BY datetime(createdAt) DESC, rowid DESC
  LIMIT ? OFFSET ?
`);

const countReviewsStmt = db.prepare(`
  SELECT COUNT(*) as total FROM reviews
`);

const insertReviewStmt = db.prepare(`
  INSERT INTO reviews (id, userName, rating, comment, createdAt)
  VALUES (?, ?, ?, ?, ?)
`);

const statsSummaryStmt = db.prepare(`
  SELECT
    COUNT(*) as totalReviews,
    COALESCE(AVG(rating), 0) as averageRating
  FROM reviews
`);

const statsDistributionStmt = db.prepare(`
  SELECT rating, COUNT(*) as count
  FROM reviews
  GROUP BY rating
`);

// GET /api/reviews - Retrieve all reviews sorted newest first (supports limit & offset)
router.get('/', (req: Request, res: Response) => {
  try {
    const rawLimit = req.query.limit;
    const rawOffset = req.query.offset;

    const parsedLimit =
      typeof rawLimit === 'string' && rawLimit.trim() !== ''
        ? Number.parseInt(rawLimit, 10)
        : 50;
    const parsedOffset =
      typeof rawOffset === 'string' && rawOffset.trim() !== ''
        ? Number.parseInt(rawOffset, 10)
        : 0;

    if (
      !Number.isInteger(parsedLimit) ||
      parsedLimit < 1 ||
      parsedLimit > 100 ||
      !Number.isInteger(parsedOffset) ||
      parsedOffset < 0
    ) {
      res.status(400).json({
        error: 'Paramètres de pagination invalides.',
      });
      return;
    }

    const reviews = selectReviewsStmt.all(parsedLimit, parsedOffset) as unknown as Review[];
    const countRow = countReviewsStmt.get() as { total: number } | undefined;
    const total = Number(countRow?.total ?? 0);

    res.json({
      reviews,
      total,
      hasMore: parsedOffset + reviews.length < total,
    });
  } catch {
    res.status(500).json({
      error: 'Impossible de récupérer les avis clients pour le moment.',
    });
  }
});

// GET /api/reviews/stats - Retrieve average rating, total reviews, and 1-5 star breakdown
router.get('/stats', (_req: Request, res: Response) => {
  try {
    const summaryRow = statsSummaryStmt.get() as
      | { totalReviews: number; averageRating: number }
      | undefined;

    const totalReviews = Number(summaryRow?.totalReviews ?? 0);
    const averageRating =
      totalReviews > 0 ? Math.round(Number(summaryRow?.averageRating ?? 0) * 10) / 10 : 0;

    const distribution: RatingDistribution = {
      1: 0,
      2: 0,
      3: 0,
      4: 0,
      5: 0,
    };

    const rows = statsDistributionStmt.all() as Array<{ rating: number; count: number }>;
    for (const row of rows) {
      const star = Number(row.rating) as keyof RatingDistribution;
      if (star >= 1 && star <= 5) {
        distribution[star] = Number(row.count);
      }
    }

    const payload: ReviewStatsData = {
      averageRating,
      totalReviews,
      distribution,
    };

    res.json(payload);
  } catch {
    res.status(500).json({
      error: 'Impossible de calculer les statistiques des avis.',
    });
  }
});

// POST /api/reviews - Validate and persist a new review
router.post('/', (req: Request, res: Response) => {
  try {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (!checkPostRateLimit(clientIp)) {
      res.status(429).json({
        error: 'Trop de publications en peu de temps. Veuillez réessayer dans quelques minutes.',
      });
      return;
    }

    const body = req.body;
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      res.status(400).json({ error: 'Format de requête invalide.' });
      return;
    }

    const rawName = (body as Record<string, unknown>).userName;
    const rawRating = (body as Record<string, unknown>).rating;
    const rawComment = (body as Record<string, unknown>).comment;

    if (typeof rawName !== 'string' || typeof rawComment !== 'string') {
      res.status(400).json({
        error: 'Le nom complet et le commentaire sont obligatoires.',
      });
      return;
    }

    const userName = sanitizeText(rawName).replace(/\s+/g, ' ');
    const comment = sanitizeText(rawComment);
    const rating = typeof rawRating === 'number' ? rawRating : Number(rawRating);

    if (userName.length < 2 || userName.length > 80) {
      res.status(400).json({
        error: 'Le nom complet doit contenir entre 2 et 80 caractères.',
      });
      return;
    }

    if (containsUnsafeMarkup(userName) || containsUnsafeMarkup(comment)) {
      res.status(400).json({
        error: 'Les balises HTML ou scripts ne sont pas autorisés dans les avis.',
      });
      return;
    }

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      res.status(400).json({
        error: 'La note doit être un nombre entier compris entre 1 et 5.',
      });
      return;
    }

    if (comment.length < 10 || comment.length > 1000) {
      res.status(400).json({
        error: 'Le commentaire doit contenir entre 10 et 1000 caractères.',
      });
      return;
    }

    const review: Review = {
      id: crypto.randomUUID(),
      userName,
      rating,
      comment,
      createdAt: new Date().toISOString(),
    };

    insertReviewStmt.run(
      review.id,
      review.userName,
      review.rating,
      review.comment,
      review.createdAt
    );

    res.status(201).json({
      review,
      message: 'Merci ! Votre avis a bien été publié.',
    });
  } catch {
    res.status(500).json({
      error: "Une erreur est survenue lors de l'enregistrement de votre avis.",
    });
  }
});

export default router;
