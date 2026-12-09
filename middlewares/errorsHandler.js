import sendError from '../utils/sendError.js';

function errorsHandler(err, req, res, next) {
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
