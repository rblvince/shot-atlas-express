import multer from 'multer';
import sendError from '../utils/sendError.js';

export const FRAME_MAX_BYTES = 2 * 1024 * 1024;

// One file, field "frame", kept in memory so it is checked before anything is written.
const parseFrame = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: FRAME_MAX_BYTES, files: 1, fields: 0, parts: 1 },
}).single('frame');

// Every parsing failure is the client's fault: limits from multer, and malformed
// multipart bodies (e.g. "Unexpected end of form") from busboy underneath.
function uploadFrame(req, res, next) {
  parseFrame(req, res, (err) => {
    if (!err) return next();
    const message = err.code === 'LIMIT_FILE_SIZE' ? 'Frame too large (max 2 MB)' : 'Invalid upload';
    return sendError(res, 400, message);
  });
}

export default uploadFrame;
