import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { errorMiddleware } from "./middlewares/error.js";
import reservationRouter from "./routes/reservationRoute.js";

const app = express();
dotenv.config({ path: "./config.env" });

// ✅ Configure CORS
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173", // fallback for dev
    methods: ["GET", "POST", "PUT", "DELETE"], // allow all standard methods
    credentials: true,
  })
);

// ✅ Body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ Routes
app.use("/api/v1/reservation", reservationRouter);

// ✅ Test route
app.get("/", (req, res) => {
  return res.status(200).json({
    success: true,
    message: "HELLO WORLD AGAIN",
  });
});

// ✅ Error handler middleware
app.use(errorMiddleware);

export default app;
