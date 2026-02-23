// server.js
import express from "express";
import admin from "firebase-admin";
import cors from "cors";
import "dotenv/config";

// Import the scheduler (ensure scheduler.js is also converted to ES6)
import "./utils/scheduler.js";

// Import Routes (Note: .js extension is MANDATORY in ES6 imports)
import userRoutes from "./routes/userRoutes.js";
import sosRoutes from "./routes/sosRoutes.js";
import navigationRoutes from "./routes/navigationRoutes.js";
import alertRoutes from "./routes/alertRoutes.js";
import authRoutes from "./routes/authRoutes.js";

const app = express();

// 1. MIDDLEWARE
app.use(cors());
app.use(express.json());

// 3. API ROUTES
app.use("/api/users", userRoutes);
app.use("/api/sos", sosRoutes);
app.use("/api/navigation", navigationRoutes);
app.use("/api/alerts", alertRoutes);
app.use("/api/auth", authRoutes);

// 4. TEST ROUTE
app.get("/", (req, res) => {
  res.send(
    "SafeRoute Backend API is online (ES6 Mode) and synchronized with Firebase.",
  );
});

// 5. GLOBAL ERROR HANDLER
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: "SafeRoute Server Error",
    error: err.message,
  });
});

// 6. START SERVER
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`SafeRoute Server running on port ${PORT} using ES6 Modules`);
});
