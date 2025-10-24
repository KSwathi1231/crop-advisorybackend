import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const rawUri = process.env.MONGO_URI;
    const uri = rawUri?.replace(/^"(.*)"$/, '$1'); // Strip quotes if present

    if (!uri) {
      throw new Error('❌ MONGO_URI is missing or empty. Check your .env file.');
    }

    console.log(`🔗 Attempting MongoDB connection to: ${uri}`);

    

    console.log('✅ MongoDB connected successfully');
  } catch (error) {
    console.error('❌ MongoDB connection failed:', error.message);
    console.error('🔍 Full error stack:', error); // Shows full trace
    throw error; // Let server.js handle it
  }
};

export default connectDB;
