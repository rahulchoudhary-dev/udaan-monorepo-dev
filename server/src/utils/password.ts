import { randomBytes, scryptSync, timingSafeEqual } from 'crypto';

/**
 * Hashes a password with scrypt (Node built-in — no external dependency and no
 * plaintext stored). Format: `salt:hash`.
 */
export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString('hex');
  const hash = scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

/** Verifies a plaintext password against a stored `salt:hash` value. */
export function verifyPassword(password: string, stored: string): boolean {
  const [salt, hash] = stored.split(':');
  if (!salt || !hash) return false;
  const hashed = scryptSync(password, salt, 64);
  const original = Buffer.from(hash, 'hex');
  return hashed.length === original.length && timingSafeEqual(hashed, original);
}
