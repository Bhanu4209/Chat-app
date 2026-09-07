const jwt = require('jsonwebtoken');
const registerChatHandlers = require('./chat.socket');
const { User } = require('../models');
const { clearSocket } = require('../utils/socketRateLimiter');

const initSocket = (io) => {
  // Authenticate every socket connection before allowing it
  io.use((socket, next) => {
    const token = socket.handshake.auth?.token;

    if (!token) {
      return next(new Error('Authentication error: No token provided'));
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      socket.user = decoded; // { id, username }
      next();
    } catch (err) {
      next(new Error('Authentication error: Invalid token'));
    }
  });

  io.on('connection', async (socket) => {
        console.log(`User connected: ${socket.user.username} (${socket.id})`);

        // Mark user online
        await User.update({ isOnline: true }, { where: { id: socket.user.id } });
        socket.broadcast.emit('user:online', { userId: socket.user.id });

        registerChatHandlers(io, socket);

        socket.on('disconnect', async () => {
            clearSocket(socket.id);
            console.log(`User disconnected: ${socket.user.username}`);
            await User.update({ isOnline: false }, { where: { id: socket.user.id } });
            socket.broadcast.emit('user:offline', { userId: socket.user.id });
        });
   });
};

module.exports = initSocket;