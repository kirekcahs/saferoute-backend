import { db } from '../config/firebase.js'; // Use the initialized DB instance
import admin from 'firebase-admin'; // Kept ONLY for ServerValue.TIMESTAMP

// Export as named constant
export const triggerSOS = async (req, res) => {
  try {
    const { uid, latitude, longitude, personCount, condition } = req.body;

    // 1. Create a unique entry in the 'sos_alerts' node using the safe 'db' instance
    const newAlertRef = db.ref('sos_alerts').push();

    // 2. Set the data packet with real-time metadata
    await newAlertRef.set({
      userId: uid,
      latitude,
      longitude,
      personCount,
      condition,
      status: "Pending",
      timeSent: admin.database.ServerValue.TIMESTAMP 
    });

    res.status(200).json({ 
      success: true, 
      message: "Distress signal transmitted to LGU Dashboard.",
      alertId: newAlertRef.key 
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const updateAlertStatus = async (req, res) => {
  try {
    const { alertId } = req.params;
    const { status } = req.body; 

    // Using the safe 'db' instance
    await db.ref(`sos_alerts/${alertId}`).update({
      status: status,
      updatedAt: admin.database.ServerValue.TIMESTAMP
    });

    res.status(200).json({ success: true, message: `Status updated to ${status}` });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};