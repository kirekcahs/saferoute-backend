import admin from 'firebase-admin';
import { createRequire } from 'module';
import 'dotenv/config'; // Loads .env variables automatically

const require = createRequire(import.meta.url);
const serviceAccount = require("./serviceAccountKey.json");

// Initialize Firebase only if it hasn't been initialized yet
if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    databaseURL: process.env.FIREBASE_DB_URL
  });
}

// Export the initialized services for your controllers to use
export const db = admin.database();
export const messaging = admin.messaging(); // For your Alerts