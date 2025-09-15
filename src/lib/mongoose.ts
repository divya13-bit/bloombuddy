// src/lib/mongoose.ts
import mongoose from "mongoose";
import { seedRoles } from "./seedRoles";

const MONGODB_URI = process.env.MONGODB_URI as string;

if (!MONGODB_URI) {
  throw new Error("❌ Please define MONGODB_URI inside .env.local");
}

let cached = (global as any).mongoose;

if (!cached) {
  cached = (global as any).mongoose = { conn: null, promise: null };
}

async function connectDB() {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI).then(async (mongooseInstance) => {
      console.log("✅ Connected to MongoDB");

      // 🌱 Seed roles once after connection
      try {
        await seedRoles();
        console.log("🌱 Roles seeded successfully");
      } catch (err) {
        console.error("❌ Role seeding failed:", err);
      }

      return mongooseInstance;
    });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}

export default connectDB;