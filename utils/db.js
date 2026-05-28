const mongoose = require('mongoose');
const path = require('path');

function connectDB(uri) {
  const DB_PATH = uri || process.env.MONGODB_URI || 'mongodb://localhost:27017/airbnb';
  return mongoose.connect(DB_PATH);
}

module.exports = { connectDB, mongoose };
