import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import eventRoutes from "./routes/eventRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";

dotenv.config();

const app = express();

// ✅ CORS – React frontend (port 5173) ko allow karo
app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

// ✅ JSON body parse
app.use(express.json());

// ✅ MongoDB connect
connectDB();

// ✅ Test route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// ✅ API routes
app.use("/api/auth", authRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/ai", aiRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
