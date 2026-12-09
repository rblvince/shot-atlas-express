import { UnauthorizedError } from 'express-oauth2-jwt-bearer';
import sendError from '../utils/sendError.js';

function errorsHandler(err, req, res, next) {
  // Missing, malformed, expired or foreign token: always 401, with the Bearer challenge header.
  if (err instanceof UnauthorizedError) {
    res.set(err.headers);
    return sendError(res, 401, 'Unauthorized');
  }
  // Malformed JSON body: express.json() marks it with type 'entity.parse.failed'.
  if (err.type === 'entity.parse.failed') return sendError(res, 400, 'Invalid JSON body');
  // Unique constraint hit by a race between our check and the write.
  if (err.code === 'P2002') return sendError(res, 409, 'Already exists');
  // Record deleted between our check and the write (e.g. a frame upload racing a DELETE).
  if (err.code === 'P2025') return sendError(res, 404, 'Not found');

  console.error(err);
  res.status(500).json({ error: 'Internal server error', status: 500 });
}

export default errorsHandler;
