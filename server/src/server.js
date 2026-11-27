const http = require('http');
const app = require('./app');
const config = require('./config/env');
const { connectDB } = require('./config/db');
const { initSockets } = require('./sockets');
const { registerEventListeners } = require('./events/listeners');
const User = require('./models/User');

const seedDefaultAdmin = async () => {
  try {
    const existing = await User.findOne({
      $or: [{ username: 'admin' }, { email: 'admin@uob.ac.uk' }],
    });

    if (!existing) {
      const passwordHash = await User.hashPassword('Admin123!');
      await User.create({
        username: 'admin',
        email: 'admin@uob.ac.uk',
        passwordHash,
        role: 'admin',
        avatar: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><circle cx='50' cy='50' r='48' fill='%23111827' stroke='%2338bdf8' stroke-width='4'/><polygon points='50,15 85,38 72,82 50,72 28,82 15,38' fill='%230284c7'/><circle cx='50' cy='50' r='18' fill='%2338bdf8'/><circle cx='50' cy='50' r='10' fill='%23ffffff'/></svg>",
      });
      console.log('👑 [Security] Pre-configured Administrator account seeded: "admin" / "Admin123!"');
    } else if (existing.role !== 'admin') {
      existing.role = 'admin';
      await existing.save();
    }
  } catch (err) {
    console.warn('[Security] Admin seed notice:', err.message);
  }
};

const startServer = async () => {
  try {
    // 1. Connect to MongoDB database
    await connectDB();

    // 1.1 Ensure default Administrator exists for immediate login
    await seedDefaultAdmin();

    // 2. Create HTTP server instance
    const httpServer = http.createServer(app);

    // 3. Initialize Socket.io real-time engine
    initSockets(httpServer, config.clientUrl);

    // 4. Register internal EventBus listeners
    registerEventListeners();

    // 5. Start listening for incoming traffic
    httpServer.listen(config.port, () => {
      console.log(`===============================================`);
      console.log(` 🐟 Fish Hunter Game Server Running`);
      console.log(` 🚀 Port: ${config.port}`);
      console.log(` 🌍 Environment: ${config.nodeEnv}`);
      console.log(` 🔗 Client URL: ${config.clientUrl}`);
      console.log(` 🎯 Fish API: ${config.fishApiUrl}`);
      console.log(`===============================================`);
    });
  } catch (error) {
    console.error('Fatal Server Startup Error:', error);
    process.exit(1);
  }
};

startServer();
