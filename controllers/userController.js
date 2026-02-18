import admin from 'firebase-admin';
const db = admin.database();

// Export as a named constant for ES6 Module support
export const registerUser = async (req, res) => {
  try {
    // Capturing the identity and medical needs per your ERD
    const { uid, name, age, phone, healthStatus, isPWD } = req.body;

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

    // Background GPS Latching logic for continuous monitoring
    await db.ref(`users/${uid}/location`).update({
      latitude,
      longitude,
      lastUpdated: admin.database.ServerValue.TIMESTAMP
    });

    res.status(200).json({ success: true });
  } catch (error) {
    // 500 status but handled silently by the mobile background service
    res.status(500).json({ success: false, error: error.message });
  }
};