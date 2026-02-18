// utils/scheduler.js
import cron from 'node-cron';
import { checkWeatherTrigger } from '../controllers/alertController.js';

// Automated weather check every 30 minutes
cron.schedule('*/30 * * * *', () => {
    console.log('SafeRoute: Running automated weather check for Malabon City...');
    checkWeatherTrigger();
});