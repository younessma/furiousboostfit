import crypto from 'node:crypto';
import { Router, type Request, type Response } from 'express';
import { WEEKLY_SCHEDULE } from '../../src/data/planningData.ts';
import type {
  BookingAvailabilityResponse,
  ClassBooking,
} from '../../src/types/booking.ts';
import { db } from '../db.ts';

const router = Router();

const SCHEDULE_MAP = new Map(
  WEEKLY_SCHEDULE.map((session) => [session.id, session])
);

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 20;
const bookingRateTracker = new Map<string, { count: number; resetAt: number }>();

function checkBookingRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = bookingRateTracker.get(ip);
  if (!entry || now > entry.resetAt) {
    bookingRateTracker.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    return false;
  }
  entry.count += 1;
  return true;
}

function sanitizeText(raw: string): string {
  return raw
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim();
}

function containsUnsafeMarkup(value: string): boolean {
  return /<[^>]*>|javascript:|data:text\/html/i.test(value);
}

const countAllBookingsBySessionStmt = db.prepare(`
  SELECT sessionId, COUNT(*) as count
  FROM bookings
  GROUP BY sessionId
`);

const countBookingsForSessionStmt = db.prepare(`
  SELECT COUNT(*) as count
  FROM bookings
  WHERE sessionId = ?
`);

const findExistingBookingStmt = db.prepare(`
  SELECT id
  FROM bookings
  WHERE sessionId = ? AND LOWER(email) = LOWER(?)
  LIMIT 1
`);

const insertBookingStmt = db.prepare(`
  INSERT INTO bookings (id, sessionId, referenceCode, fullName, email, phone, notes, createdAt)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?)
`);

// GET /api/bookings/availability - Return total booked count per session
router.get('/availability', (_req: Request, res: Response) => {
  try {
    const dbCounts = new Map<string, number>();
    const rows = countAllBookingsBySessionStmt.all() as Array<{
      sessionId: string;
      count: number;
    }>;

    for (const row of rows) {
      dbCounts.set(row.sessionId, Number(row.count));
    }

    const bookedCounts: Record<string, number> = {};
    for (const session of WEEKLY_SCHEDULE) {
      const dbCount = dbCounts.get(session.id) ?? 0;
      bookedCounts[session.id] = Math.min(
        session.capacity,
        session.initialBooked + dbCount
      );
    }

    const payload: BookingAvailabilityResponse = { bookedCounts };
    res.json(payload);
  } catch {
    res.status(500).json({
      error: 'Impossible de charger les disponibilités du planning.',
    });
  }
});

// POST /api/bookings - Validate and persist a group class reservation
router.post('/', (req: Request, res: Response) => {
  try {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (!checkBookingRateLimit(clientIp)) {
      res.status(429).json({
        error:
          'Trop de réservations effectuées récemment. Veuillez patienter quelques minutes.',
      });
      return;
    }

    const body = req.body;
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      res.status(400).json({ error: 'Format de requête invalide.' });
      return;
    }

    const raw = body as Record<string, unknown>;
    if (
      typeof raw.sessionId !== 'string' ||
      typeof raw.fullName !== 'string' ||
      typeof raw.email !== 'string' ||
      typeof raw.phone !== 'string'
    ) {
      res.status(400).json({
        error: 'Veuillez renseigner tous les champs obligatoires.',
      });
      return;
    }

    const sessionId = sanitizeText(raw.sessionId);
    const session = SCHEDULE_MAP.get(sessionId);
    if (!session) {
      res.status(404).json({
        error: 'Le créneau sélectionné est introuvable dans le planning.',
      });
      return;
    }

    const fullName = sanitizeText(raw.fullName).replace(/\s+/g, ' ');
    const email = sanitizeText(raw.email).toLowerCase();
    const phone = sanitizeText(raw.phone).replace(/\s+/g, ' ');
    const notes =
      typeof raw.notes === 'string' ? sanitizeText(raw.notes) : '';

    if (fullName.length < 2 || fullName.length > 80) {
      res.status(400).json({
        error: 'Le nom complet doit contenir entre 2 et 80 caractères.',
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email) || email.length > 120) {
      res.status(400).json({
        error: 'Veuillez saisir une adresse email valide.',
      });
      return;
    }

    const cleanedPhone = phone.replace(/[\s\-().]/g, '');
    if (cleanedPhone.length < 8 || cleanedPhone.length > 20 || !/^\+?\d+$/.test(cleanedPhone)) {
      res.status(400).json({
        error: 'Veuillez saisir un numéro de téléphone valide.',
      });
      return;
    }

    if (notes.length > 300) {
      res.status(400).json({
        error: 'Votre remarque ne peut pas dépasser 300 caractères.',
      });
      return;
    }

    if (
      containsUnsafeMarkup(fullName) ||
      containsUnsafeMarkup(email) ||
      containsUnsafeMarkup(phone) ||
      containsUnsafeMarkup(notes)
    ) {
      res.status(400).json({
        error: 'Les balises HTML ou scripts ne sont pas autorisés.',
      });
      return;
    }

    const booking: ClassBooking = {
      id: crypto.randomUUID(),
      sessionId: session.id,
      referenceCode: `BF-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
      fullName,
      email,
      phone,
      notes,
      createdAt: new Date().toISOString(),
    };

    let transactionBookedCount = session.initialBooked;

    db.exec('BEGIN IMMEDIATE');
    try {
      const existing = findExistingBookingStmt.get(session.id, email) as
        | { id: string }
        | undefined;

      if (existing) {
        db.exec('ROLLBACK');
        res.status(409).json({
          error: 'Une réservation existe déjà pour ce créneau avec cette adresse email.',
        });
        return;
      }

      const countRow = countBookingsForSessionStmt.get(session.id) as
        | { count: number }
        | undefined;
      const dbCount = Number(countRow?.count ?? 0);
      const currentBooked = session.initialBooked + dbCount;

      if (currentBooked >= session.capacity) {
        db.exec('ROLLBACK');
        res.status(409).json({
          error: 'Ce cours est désormais complet. Veuillez choisir un autre créneau.',
        });
        return;
      }

      insertBookingStmt.run(
        booking.id,
        booking.sessionId,
        booking.referenceCode,
        booking.fullName,
        booking.email,
        booking.phone,
        booking.notes,
        booking.createdAt
      );

      transactionBookedCount = currentBooked + 1;
      db.exec('COMMIT');
    } catch (txErr) {
      try {
        db.exec('ROLLBACK');
      } catch {
        // Ignore rollback failure if transaction was already closed
      }
      throw txErr;
    }

    const remainingSpots = Math.max(0, session.capacity - transactionBookedCount);

    res.status(201).json({
      booking,
      bookedCount: transactionBookedCount,
      remainingSpots,
      message: 'Votre place est confirmée. À très vite chez furiousboostfit Casablanca.',
    });
  } catch {
    res.status(500).json({
      error: "Une erreur est survenue lors de l'enregistrement de votre réservation.",
    });
  }
});

export default router;
