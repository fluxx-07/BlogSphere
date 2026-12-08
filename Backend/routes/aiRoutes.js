
import express from 'express';

import { improveContent } from '../controllers/aiController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/improve', authMiddleware, improveContent);

export default router;
