const mongoose = require('mongoose');
const dns = require('dns');
const { MONGO_URI } = require('./env');

// Fix for Windows querySrv DNS resolution on local networks
try {
  dns.setServers(['8.8.8.8', '8.8.4.4']);
} catch (e) {}

let cachedPromise = null;

const connectDB = async () => {
  if (mongoose.connection && mongoose.connection.readyState >= 1) {
    return mongoose.connection;
  }
  if (!cachedPromise) {
    cachedPromise = mongoose.connect(MONGO_URI, {
      autoIndex: true,
      serverSelectionTimeoutMS: 8000,
    }).then((conn) => {
      console.log(`[MongoDB] Database connected successfully: ${conn.connection.host}/${conn.connection.name}`);
      return conn;
    }).catch((err) => {
      cachedPromise = null;
      console.error(`[MongoDB] Connection error: ${err.message}`);
      throw err;
    });
  }
  return cachedPromise;
};

module.exports = connectDB;

