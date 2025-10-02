import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { errorMiddleware } from "./middlewares/error.js";
import reservationRouter from "./routes/reservationRoute.js";
import authRouter from "./routes/authRoute.js"; // ✅ Import auth routes

dotenv.config({ path: "./config.env" });

const app = express();

// ✅ Configure CORS (allow frontend connection)
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173", // frontend URL
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true, // allow cookies / auth headers
  })
);

// ✅ Body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ API Routes
app.use("/api/v1/reservation", reservationRouter); // Reservation system
app.use("/api/v1/auth", authRouter); // Login / Signup system

// ✅ Health check route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is running 🚀",
  });
});

// ✅ Error handler middleware
app.use(errorMiddleware);

export default app;
