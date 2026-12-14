import mongoose from 'mongoose';

/**
 * Connect to MongoDB (MongoDB Atlas M0 cluster via MONGO_URI in .env,
 * or local MongoDB instance during local development).
 */
export const connectDB = async () => {
  const uri = process.env.MONGO_URI;

  if (!uri) {
    throw new Error('MONGO_URI is not defined in environment variables.');
  }

  const conn = await mongoose.connect(uri);
  console.log(`MongoDB connected: ${conn.connection.host}/${conn.connection.name}`);
  return conn;
};

export const disconnectDB = async () => {
  await mongoose.disconnect();
};
