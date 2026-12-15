const mongoose = require('mongoose');

async function connectDB() {
  const mongoUrl = process.env.MONGO_URL;
  if (!mongoUrl) {
    throw new Error('MONGO_URL is not defined in environment variables');
  }
  await mongoose.connect(mongoUrl);
  console.log(`MongoDB connected: ${mongoose.connection.host}`);
}

module.exports = connectDB;
