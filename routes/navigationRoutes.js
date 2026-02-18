import express from 'express';
// Mandatory .js extension for local ES6 imports
import { getNearestCenters } from '../controllers/navigationController.js';

const router = express.Router();

router.get('/nearest', getNearestCenters);

export default router;