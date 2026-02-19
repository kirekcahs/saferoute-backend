import { messaging } from '../config/firebase.js'; // Import the initialized messaging service
import axios from 'axios';

export const sendManualAlert = async (req, res) => {
  try {
    const { title, body, severity } = req.body;

    // The message payload for FCM
    const message = {
      notification: {
        title: title, 
        body: body,
      },
      topic: 'emergency_alerts',
      data: {
        severityLevel: severity, 
        timestamp: new Date().toISOString()
      }
    };

    // Use the imported 'messaging' instance directly
    await messaging.send(message);
    
    res.status(200).json({ success: true, message: "Manual alert broadcasted." });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const checkWeatherTrigger = async (req, res) => {
    try {
        const response = await axios.get(
            `https://api.openweathermap.org/data/2.5/weather?q=Malabon&appid=${process.env.OPENWEATHER_API_KEY}`
        );
        
        const weatherCondition = response.data.weather[0].main;

        if (weatherCondition === 'Rain' || weatherCondition === 'Thunderstorm') {
            const autoMessage = {
                notification: {
                    title: "SafeRoute: Weather Advisory",
                    body: "Heavy rain detected in Malabon. Monitor water levels at Tinajeros Bridge."
                },
                topic: 'emergency_alerts'
            };
            await messaging.send(autoMessage);
        }

        // CRITICAL FIX: The Scheduler calls this function without 'res'.
        // We only try to send a JSON response if a real user (Admin) triggered this manually.
        if (res) {
            res.status(200).json({ success: true, condition: weatherCondition });
        } else {
            console.log(`Automated Check Complete: Condition is ${weatherCondition}`);
        }

    } catch (error) {
        if (res) {
            res.status(500).json({ success: false, error: error.message });
        } else {
            console.error("Automated Weather Check Failed:", error.message);
        }
    }
};