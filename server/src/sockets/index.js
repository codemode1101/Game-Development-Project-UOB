const { Server } = require('socket.io');

let io = null;

const initSockets = (httpServer, allowedOrigin) => {
  io = new Server(httpServer, {
    cors: {
      origin: allowedOrigin || 'http://localhost:5173',
      methods: ['GET', 'POST'],
      credentials: true,
    },
    pingTimeout: 30000,
    pingInterval: 25000,
  });

  io.on('connection', (socket) => {
    console.log(`[Socket.io] Client connected: ${socket.id}`);

    // Join personal room for private game events if authenticated
    socket.on('join:user', (userId) => {
      if (userId) {
        socket.join(`user:${userId}`);
        console.log(`[Socket.io] Socket ${socket.id} joined personal room user:${userId}`);
      }
    });

    // Join leaderboard feed
    socket.on('join:leaderboard', () => {
      socket.join('room:leaderboard');
      console.log(`[Socket.io] Socket ${socket.id} joined room:leaderboard`);
    });

    socket.on('disconnect', (reason) => {
      console.log(`[Socket.io] Client disconnected (${socket.id}): ${reason}`);
    });
  });

  return io;
};

const getIO = () => {
  if (!io) {
    throw new Error('Socket.io has not been initialized yet');
  }
  return io;
};

/**
 * Broadcasts an updated leaderboard to all connected clients.
 */
const broadcastLeaderboard = (leaderboardData) => {
  if (io) {
    io.emit('leaderboard:update', leaderboardData);
  }
};

/**
 * Broadcasts public game achievement event (e.g., streak milestones or game completion).
 */
const broadcastLiveActivity = (activityData) => {
  if (io) {
    io.emit('activity:feed', activityData);
  }
};

/**
 * Sends a direct message or event to a specific user's connected sockets.
 */
const sendToUser = (userId, eventName, payload) => {
  if (io && userId) {
    io.to(`user:${userId}`).emit(eventName, payload);
  }
};

module.exports = {
  initSockets,
  getIO,
  broadcastLeaderboard,
  broadcastLiveActivity,
  sendToUser,
};
