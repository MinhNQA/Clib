import mongoose from 'mongoose';
import { Errors } from '../shared/errors.js';

let connectionPromise: Promise<typeof mongoose> | null = null;
let listenersAttached = false;

export async function connectDB(): Promise<void> {
  if (!listenersAttached) {
    listenersAttached = true;
    mongoose.connection.on('disconnected', () => {
      connectionPromise = null;
    });
    mongoose.connection.on('error', (err) => {
      console.error('MongoDB connection error:', err instanceof Error ? err.message : 'Unknown error');
      connectionPromise = null;
    });
  }

  if (mongoose.connection.readyState === 1) {
    return;
  }

  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw Errors.serviceUnavailable('Database is not configured');
  }

  if (!connectionPromise) {
    connectionPromise = mongoose
      .connect(uri, {
        serverSelectionTimeoutMS: 5000,
        connectTimeoutMS: 10000,
      })
      .catch((error) => {
        connectionPromise = null;
        throw error;
      });
  }

  await connectionPromise;
}
