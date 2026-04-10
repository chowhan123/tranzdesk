const mongoose = require('mongoose');

let isConnected = false;

const connectDB = async () => {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    console.error('❌  MONGODB_URI is not defined in .env');
    process.exit(1);
  }

  if (isConnected && mongoose.connection.readyState === 1) {
    console.log('♻️   Reusing existing MongoDB connection');
    return;
  }

  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 10000,
      connectTimeoutMS: 10000,
      maxPoolSize: 5,
    });

    isConnected = true;
    console.log(`✅ MongoDB connected → ${conn.connection.host}`);

    mongoose.connection.on('disconnected', () => {
      console.log('⚠️ MongoDB disconnected');
      isConnected = false;
    });

    mongoose.connection.on('reconnected', () => {
      console.log('✅ MongoDB reconnected');
      isConnected = true;
    });

  } catch (err) {
    isConnected = false;
    console.error('\n❌  MongoDB connection failed:', err.message);

    if (err.message.includes('ECONNREFUSED') || err.message.includes('queryTxt')) {
      console.error('\n🔧  Fix: Your .env MONGODB_URI is wrong or Atlas blocked your IP');
      console.error('    → Go to cloud.mongodb.com → Network Access → Allow 0.0.0.0/0');
      console.error('    → OR switch to local: MONGODB_URI=mongodb://localhost:27017/tranzdesk\n');
    }

    process.exit(1);
  }
};

module.exports = connectDB;
