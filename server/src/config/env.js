const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const config = {
  port: parseInt(process.env.PORT, 10) || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
  mongoUri: process.env.MONGODB_URI || '',
  jwtSecret: process.env.JWT_SECRET || 'fish_hunter_super_secure_jwt_secret_key_2026',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  fishApiUrl: process.env.FISH_API_URL || 'https://marcconrad.com/uob/fish/api.php',
  adminSecretCode: process.env.ADMIN_SECRET_CODE || 'UOB_ADMIN_2026',
};

module.exports = config;
