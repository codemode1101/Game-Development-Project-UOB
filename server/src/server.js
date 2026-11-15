const http = require('http');
const app = require('./app');
const config = require('./config/env');
const { connectDB } = require('./config/db');
const { initSockets } = require('./sockets');
const { registerEventListeners } = require('./events/listeners');

const startServer = async () => {
  try {
    // 1. Connect to MongoDB database
    await connectDB();

    // 2. Create HTTP server instance
    const httpServer = http.createServer(app);

    // 3. Initialize Socket.io real-time engine
    initSockets(httpServer, config.clientUrl);

    // 4. Register internal EventBus listeners
    registerEventListeners();

    // 5. Start listening for incoming traffic
    httpServer.listen(config.port, () => {
      console.log(`===============================================`);
      console.log(` ❤️ Heart Hunter Game Server Running`);
      console.log(` 🚀 Port: ${config.port}`);
      console.log(` 🌍 Environment: ${config.nodeEnv}`);
      console.log(` 🔗 Client URL: ${config.clientUrl}`);
      console.log(` 🎯 Heart API: ${config.heartApiUrl}`);
      console.log(`===============================================`);
    });
  } catch (error) {
    console.error('Fatal Server Startup Error:', error);
    process.exit(1);
  }
};

startServer();
