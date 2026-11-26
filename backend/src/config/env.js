const dotenv = require('dotenv');
dotenv.config();

module.exports = {
  PORT: process.env.PORT || 5000,
  NODE_ENV: process.env.NODE_ENV || 'development',
  MONGO_URI: process.env.MONGO_URI || 'mongodb+srv://veloop_admin:i1vbWwMCdTdYUwpA@cluster0.z6qownw.mongodb.net/veloop_rewards?retryWrites=true&w=majority',
  JWT_SECRET: process.env.JWT_SECRET || 'veloop_super_secure_jwt_secret_key_2026_aubergine_gold',
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '7d',
  FRONTEND_URL: process.env.FRONTEND_URL || 'http://localhost:5173',
};

