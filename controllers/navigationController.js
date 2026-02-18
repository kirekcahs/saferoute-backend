import admin from 'firebase-admin';
const db = admin.database();

// Named export for the Haversine formula - useful for unit testing!
export const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Earth's radius in kilometers
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; // Distance in km
};

export const getNearestCenters = async (req, res) => {
    try {
        const { latitude, longitude } = req.query;

        // 1. Fetch all Evacuation Centers from Firebase
        const centersSnapshot = await db.ref('evacuation_centers').once('value');
        const centers = centersSnapshot.val();

        if (!centers) {
            return res.status(404).json({ success: false, message: "No evacuation centers found." });
        }

        const nearbyCenters = [];

        // 2. Loop through centers and calculate distances
        Object.keys(centers).forEach(key => {
            const center = centers[key];
            // Capacity check ensures "Functional Suitability" per ISO standards
            if (center.currentOccupancy < center.capacity && center.isActive) {
                const distance = calculateDistance(latitude, longitude, center.latitude, center.longitude);
                nearbyCenters.push({ id: key, ...center, distance });
            }
        });

        // 3. Sort by nearest distance
        nearbyCenters.sort((a, b) => a.distance - b.distance);

        res.status(200).json({ success: true, centers: nearbyCenters });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};