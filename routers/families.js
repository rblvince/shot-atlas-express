import express from 'express';
import familiesController from '../controllers/familiesController.js';

const router = express.Router();

router.get('/', familiesController.index);

export default router;
