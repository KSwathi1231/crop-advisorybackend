import mongoose from 'mongoose';

const connectWithUri = async (uri) => {
  return mongoose.connect(uri, {
    dbName: 'crop-advisory',
  });
};

const connectDB = async () => {
  const atlasUri = process.env.MONGO_URI?.replace(/^"|"$/g, '');

  if (!atlasUri) {
    console.error('❌ No Atlas URI found in environment. Exiting...');
    process.exit(1);
  }

  try {
    await connectWithUri(atlasUri);
    mongoose.connection.once('open', () => {
      console.log('✅ Connected to MongoDB Atlas:', mongoose.connection.name);
    });
  } catch (err) {
    console.error('❌ MongoDB Atlas connection failed:', err.message);
    console.error('🚨 Fix your Atlas URI or check IP whitelist.');
    process.exit(1);
  }
};

export default connectDB;
