import express from 'express';
import shotsController from '../controllers/shotsController.js';
import uploadFrame from '../middlewares/uploadFrame.js';
import { createRequireAuth, readAuthConfig, requireOwner } from '../middlewares/requireAuth.js';
import { createWriteLimiter } from '../middlewares/writeLimiter.js';

const router = express.Router();

// Built at startup: a missing AUTH0_* variable stops the server here, with its name.
const { audience, issuerBaseURL, ownerSub } = readAuthConfig(process.env);
const requireAuth = createRequireAuth({ audience, issuerBaseURL });
const writeLimiter = createWriteLimiter();
// Every write: rate limit first, then the token, and only then the body (upload included).
const canWrite = [writeLimiter, requireAuth, requireOwner(ownerSub)];

router.get('/', shotsController.index);
router.get('/:id', shotsController.show);
router.post('/', canWrite, shotsController.store);
router.patch('/:id', canWrite, shotsController.update);
router.put('/:id/frame', canWrite, uploadFrame, shotsController.uploadFrame);
router.delete('/:id', canWrite, shotsController.destroy);

export default router;
