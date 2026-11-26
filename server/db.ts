import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const DEFAULT_DB_RELATIVE = path.join('data', 'bestforme.db');

function resolveSafeDbPath(): string {
  const projectRoot = path.resolve(process.cwd());
  const configured = (process.env.DATABASE_PATH || DEFAULT_DB_RELATIVE).trim();
  const resolved = path.resolve(projectRoot, configured);

  if (
    resolved !== projectRoot &&
    !resolved.startsWith(projectRoot + path.sep)
  ) {
    throw new Error('Chemin de base de données non autorisé en dehors du répertoire projet.');
  }

  return resolved;
}

const dbPath = resolveSafeDbPath();
fs.mkdirSync(path.dirname(dbPath), { recursive: true });

export const db = new DatabaseSync(dbPath);

db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA foreign_keys = ON;

  CREATE TABLE IF NOT EXISTS reviews (
    id TEXT PRIMARY KEY,
    userName TEXT NOT NULL,
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment TEXT NOT NULL,
    createdAt TEXT NOT NULL
  );

  CREATE INDEX IF NOT EXISTS idx_reviews_created_at
  ON reviews(createdAt DESC);

  CREATE TABLE IF NOT EXISTS bookings (
    id TEXT PRIMARY KEY,
    sessionId TEXT NOT NULL,
    referenceCode TEXT NOT NULL,
    fullName TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    notes TEXT NOT NULL DEFAULT '',
    createdAt TEXT NOT NULL
  );

  CREATE INDEX IF NOT EXISTS idx_bookings_session_id
  ON bookings(sessionId);

  CREATE UNIQUE INDEX IF NOT EXISTS idx_bookings_session_email
  ON bookings(sessionId, LOWER(email));
`);
