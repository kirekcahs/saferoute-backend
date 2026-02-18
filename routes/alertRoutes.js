import express from 'express';
// Note the curly braces and the .js extension
import { sendManualAlert, checkWeatherTrigger } from '../controllers/alertController.js';

const router = express.Router();

router.post('/manual', sendManualAlert);
router.get('/check-weather', checkWeatherTrigger);

export default router;