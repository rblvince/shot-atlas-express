import express from 'express';
import shotsController from '../controllers/shotsController.js';

const router = express.Router();

router.get('/', shotsController.index);
router.get('/:id', shotsController.show);
router.post('/', shotsController.store);
router.patch('/:id', shotsController.update);
router.delete('/:id', shotsController.destroy);

export default router;
