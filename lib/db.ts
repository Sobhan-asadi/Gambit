import mongoose from "mongoose";

declare global {
  var mongoosePromise: Promise<typeof mongoose> | undefined;
}

export default async function connectDB() {
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is not defined");
  }

  if (!globalThis.mongoosePromise) {
    console.log("Connecting to MongoDB...");
    globalThis.mongoosePromise = mongoose.connect(process.env.MONGODB_URI);
  }

  try {
    return await globalThis.mongoosePromise;
  } catch (err) {
    globalThis.mongoosePromise = undefined;
    throw err;
  }
}
