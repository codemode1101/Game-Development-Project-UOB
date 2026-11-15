const mongoose = require('mongoose');
const config = require('./env');

let memoryServer = null;

const connectDB = async () => {
  try {
    let uri = config.mongoUri;

    // If no URI or explicitly set to memory, use MongoMemoryServer in dev/test
    if (!uri || uri === 'memory') {
      try {
        const { MongoMemoryServer } = require('mongodb-memory-server');
        memoryServer = await MongoMemoryServer.create();
        uri = memoryServer.getUri();
        console.log(`[Database] Using in-memory MongoDB instance at ${uri}`);
      } catch (err) {
        console.warn('[Database] mongodb-memory-server not available, falling back to localhost default');
        uri = 'mongodb://127.0.0.1:27017/heart_hunter';
      }
    }

    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });

    console.log(`[Database] MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error(`[Database Error] ${error.message}`);
    // If external Mongo failed and we haven't tried memory server yet in dev
    if (config.nodeEnv !== 'production' && !memoryServer) {
      try {
        console.log('[Database] Attempting fallback to mongodb-memory-server...');
        const { MongoMemoryServer } = require('mongodb-memory-server');
        memoryServer = await MongoMemoryServer.create();
        const memoryUri = memoryServer.getUri();
        const conn = await mongoose.connect(memoryUri);
        console.log(`[Database] In-memory MongoDB Connected successfully: ${memoryUri}`);
        return conn;
      } catch (fallbackErr) {
        console.error('[Database Fallback Error]', fallbackErr.message);
      }
    }
    throw error;
  }
};

const disconnectDB = async () => {
  try {
    await mongoose.disconnect();
    if (memoryServer) {
      await memoryServer.stop();
    }
    console.log('[Database] Disconnected');
  } catch (error) {
    console.error('[Database Disconnect Error]', error.message);
  }
};

module.exports = { connectDB, disconnectDB };
