import express from 'express';
import { registerUser, updateLocation } from '../controllers/userController.js';

const router = express.Router();

// Route for initial resident registration
router.post('/register', registerUser);

// Route for continuous background GPS latching
router.patch('/update-location', updateLocation);

export default router;