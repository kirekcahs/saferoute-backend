import admin from 'firebase-admin';
import axios from 'axios';

export const sendManualAlert = async (req, res) => {
  try {
    const { title, body, severity } = req.body;

    // The message payload for FCM
    const message = {
      notification: {
        title: title, // e.g., "TESTING ONLY: Flood Drill"
        body: body,
      },
      topic: 'emergency_alerts', // All users subscribe to this topic
      data: {
        severityLevel: severity, // e.g., "Critical"
        timestamp: new Date().toISOString()
      }
    };

    await admin.messaging().send(message);
    res.status(200).json({ success: true, message: "Manual alert broadcasted." });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const checkWeatherTrigger = async (req, res) => {
    try {
        // Fetching data from OpenWeather API as mentioned in your study
        const response = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=Malabon&appid=${process.env.OPENWEATHER_API_KEY}`);
        
        // Note: Real water level data usually comes from a physical sensor or LGU API.
        // For your simulation, we look for 'Rain' conditions or specific weather codes.
        const weatherCondition = response.data.weather[0].main;

        if (weatherCondition === 'Rain' || weatherCondition === 'Thunderstorm') {
            const autoMessage = {
                notification: {
                    title: "SafeRoute: Weather Advisory",
                    body: "Heavy rain detected in Malabon. Monitor water levels at Tinajeros Bridge."
                },
                topic: 'emergency_alerts'
            };
            await admin.messaging().send(autoMessage);
        }
        res.status(200).json({ success: true, condition: weatherCondition });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};