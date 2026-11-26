const mongoose = require('mongoose');
const dns = require('dns');
const { MONGO_URI } = require('./env');

// Fix for Windows querySrv DNS resolution on local networks
try {
  dns.setServers(['8.8.8.8', '8.8.4.4']);
} catch (e) {}

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(MONGO_URI, {
      autoIndex: true, // Build compound unique indexes
    });
    console.log(`[MongoDB] Database connected successfully: ${conn.connection.host}/${conn.connection.name}`);
    return conn;
  } catch (error) {
    console.error(`[MongoDB] Connection error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;

