import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

type Cache = {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
};

const globalForMongo = globalThis as typeof globalThis & {
  mongooseCache?: Cache;
};

const cache: Cache = globalForMongo.mongooseCache ?? { conn: null, promise: null };
globalForMongo.mongooseCache = cache;

export async function connectDB() {
  if (!MONGODB_URI) {
    throw new Error("Set MONGODB_URI in .env.local to your MongoDB Atlas URI.");
  }

  if (cache.conn) return cache.conn;

  cache.promise ??= mongoose.connect(MONGODB_URI, {
    bufferCommands: false,
    dbName: "coy",
    serverSelectionTimeoutMS: 8000,
  });

  cache.conn = await cache.promise;
  return cache.conn;
}
