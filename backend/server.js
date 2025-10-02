import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import app from "./app.js";

// Environment variables
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

// Validate Mongo URI
if (!MONGO_URI) {
  console.error("❌ MONGO_URI is undefined. Please set it in your .env file!");
  process.exit(1);
}

console.log("PORT:", PORT);
console.log("MONGO_URI:", MONGO_URI ? "Loaded ✅" : "❌ Not found");

// Async server starter
async function startServer() {
  try {
    // MongoDB connection
    await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log("✅ Database connected successfully");

    // Start Express server
    const server = app.listen(PORT, () =>
      console.log(`🚀 Server is running on http://localhost:${PORT}`)
    );

    // Graceful shutdown
    process.on("SIGINT", async () => {
      console.log("\n🛑 Shutting down gracefully...");
      await mongoose.connection.close();
      server.close(() => {
        console.log("✅ Server closed. MongoDB connection terminated.");
        process.exit(0);
      });
    });
  } catch (err) {
    console.error("❌ Failed to connect to MongoDB:", err.message);
    process.exit(1);
  }
}

// Run server
startServer();
