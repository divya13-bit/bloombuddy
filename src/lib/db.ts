// src/lib/db.ts
import { MongoClient, ServerApiVersion } from "mongodb";

const uri = process.env.MONGO_URI as string; // Store in .env.local

if (!uri) {
  throw new Error("❌ Please define MONGO_URI inside .env.local");
}

// Create a single client instance (avoid reconnecting on every request)
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

let clientPromise: Promise<MongoClient>;

if (process.env.NODE_ENV === "development") {
  // In dev mode, use a global variable to persist client across hot reloads
  if (!(global as any)._mongoClientPromise) {
    (global as any)._mongoClientPromise = client.connect();
  }
  clientPromise = (global as any)._mongoClientPromise;
} else {
  clientPromise = client.connect();
}

export default clientPromise;
