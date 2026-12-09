import express from 'express';
import shotsController from '../controllers/shotsController.js';

const router = express.Router();

router.get('/', shotsController.index);
router.get('/:id', shotsController.show);

export default router;
