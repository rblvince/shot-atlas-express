import { rateLimit } from 'express-rate-limit';
import sendError from '../utils/sendError.js';

const WINDOW_MS = 15 * 60 * 1000;
const WRITES_PER_WINDOW = 60;

// Caps writes per IP: each upload holds up to 2 MB in memory, so a flood is refused early.
export function createWriteLimiter({ limit = WRITES_PER_WINDOW, windowMs = WINDOW_MS } = {}) {
  return rateLimit({
    windowMs,
    limit,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    handler: (req, res) => sendError(res, 429, 'Too many requests, try again later'),
  });
}
