import express from 'express';
import { triggerSOS, updateAlertStatus } from '../controllers/sosController.js';

const router = express.Router();

// Trigger a new SOS signal
router.post('/trigger', triggerSOS);

// Admin update for status (e.g., Dispatching rescuers)
router.patch('/update/:alertId', updateAlertStatus);

export default router;