import express from "express";
import { getLearningHubReferences } from "./controllers/learningHubController.js";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import path from "path";

import connectDB from "./config/db.js";
import { seedDatabase } from "./utils/seedAdmin.js";

import authRoutes from "./routes/authRoutes.js";
import customProjectRoute from "./routes/customProject.js";
import chatRoutes from "./routes/chatRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import customRequestRoutes from "./routes/customRequestRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import uploadRoutes from "./routes/uploadRoutes.js";

// ================= LOAD ENV =================
dotenv.config();

// ================= CONNECT DATABASE & SEED =================
connectDB().then(() => {
  seedDatabase();
});

// ================= INITIALIZE APP =================
const app = express();

// ================= SECURITY =================
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
  })
);

// ================= RATE LIMIT =================
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300, // expanded limit for dashboard polling & uploads
});
app.use(limiter);

// ================= CORS CONFIG =================
const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:3000",
  "https://shiksha-source-co.netlify.app",
];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin) return callback(null, true);
      if (allowedOrigins.includes(origin) || origin.startsWith("http://localhost")) {
        return callback(null, true);
      }
      return callback(null, true); // Allow dev origins
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    credentials: true,
  })
);

// ================= BODY PARSER =================
app.use(express.json({ limit: "20mb" }));
app.use(express.urlencoded({ extended: true, limit: "20mb" }));

// ================= STATIC FILES =================
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

// ================= API ROUTES =================
app.use("/api/auth", authRoutes);
app.use("/api/custom-project", customProjectRoute);
app.use("/api/chat", chatRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/custom-requests", customRequestRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/users", userRoutes);
app.use("/api/upload", uploadRoutes);
app.get("/api/learning-hub/references", getLearningHubReferences);

// ================= HEALTH CHECK =================
app.get("/", (req, res) => {
  res.send("ShikshaSource API Running 🚀");
});

// ================= 404 HANDLER =================
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route Not Found",
  });
});

// ================= START SERVER =================
const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});