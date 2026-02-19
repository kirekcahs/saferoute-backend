import { db } from '../config/firebase.js'; // Use the safe, initialized DB
import admin from 'firebase-admin'; // Kept ONLY for ServerValue.TIMESTAMP

export const registerUser = async (req, res) => {
  try {
    const { uid, name, age, phone, healthStatus, isPWD } = req.body;

    // Using the safe 'db' instance
    await db.ref(`users/${uid}`).set({
      name,
      age,
      phone,
      healthStatus,
      isPWD,
      createdAt: admin.database.ServerValue.TIMESTAMP
    });

    res.status(201).json({ 
      success: true, 
      message: "Resident profile successfully synchronized with SafeRoute." 
    });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

export const updateLocation = async (req, res) => {
  try {
    const { uid, latitude, longitude } = req.body;

    // Background GPS Latching logic
    await db.ref(`users/${uid}/location`).update({
      latitude,
      longitude,
      lastUpdated: admin.database.ServerValue.TIMESTAMP
    });

    res.status(200).json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};