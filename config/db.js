import mongoose from "mongoose";

/**
 * Connect to MongoDB. Safe to call on every request (Vercel serverless).
 * Reuses existing connection when already connected.
 */
export default async function connectDB() {
  if (mongoose.connection.readyState >= 1) {
    console.log("[DB] Already connected (reusing connection)");
    return;
  }
  try {
    const DB_URL = process.env.MONGO_URL;
    await mongoose.connect(DB_URL);
    console.log("[DB] Database connected successfully");
  } catch (error) {
    console.error("[DB] Connection error:", error.message);
    throw error;
  }
}
