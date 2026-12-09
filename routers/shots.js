import express from 'express';
import shotsController from '../controllers/shotsController.js';
import uploadFrame from '../middlewares/uploadFrame.js';

const router = express.Router();

router.get('/', shotsController.index);
router.get('/:id', shotsController.show);
router.post('/', shotsController.store);
router.patch('/:id', shotsController.update);
router.put('/:id/frame', uploadFrame, shotsController.uploadFrame);
router.delete('/:id', shotsController.destroy);

export default router;
