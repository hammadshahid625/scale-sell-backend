import mongoose from 'mongoose';

export const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/scale_and_sell';
    await mongoose.connect(mongoUri);
    console.log('MongoDB connected');
  } catch (err: any) {
    console.error('MongoDB connection error', err.message);
    process.exit(1);
  }
};
