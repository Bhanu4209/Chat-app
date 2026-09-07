const messageService = require('../services/message.service');
const { isRateLimited } = require('../utils/socketRateLimiter');

const registerChatHandlers = (io, socket) => {
  // Join a conversation room (client calls this after opening a chat)
  socket.on('conversation:join', async ({ conversationId }) => {
    try {
      const allowed = await messageService.isMember(conversationId, socket.user.id);
      if (!allowed) {
        return socket.emit('error', { message: 'Not a member of this conversation' });
      }
      socket.join(`conversation:${conversationId}`);
    } catch (err) {
      socket.emit('error', { message: 'Failed to join conversation' });
    }
  });

  // Leave a conversation room
  socket.on('conversation:leave', ({ conversationId }) => {
    socket.leave(`conversation:${conversationId}`);
  });

  // Send a message (text and/or attachment)
  socket.on('message:send', async ({ conversationId, content, attachmentUrl, attachmentType }) => {
    if (isRateLimited(socket.id, 10, 10000)) {
      return socket.emit('error', { message: 'You are sending messages too fast' });
    }

    if (!conversationId) {
      return socket.emit('error', { message: 'conversationId is required' });
    }

    if (!content && !attachmentUrl) {
      return socket.emit('error', { message: 'Message must have content or an attachment' });
    }

    try {
      const allowed = await messageService.isMember(conversationId, socket.user.id);
      if (!allowed) {
        return socket.emit('error', { message: 'Not a member of this conversation' });
      }

      const message = await messageService.saveMessage({
        conversationId,
        senderId: socket.user.id,
        content,
        attachmentUrl,
        attachmentType,
      });

      // Broadcast to everyone in the room, including sender
      io.to(`conversation:${conversationId}`).emit('message:new', message);
    } catch (err) {
      console.error('message:send error:', err);
      socket.emit('error', { message: 'Failed to send message' });
    }
  });

  // Mark messages as read
  socket.on('message:read', async ({ conversationId }) => {
    if (!conversationId) return;

    try {
      const allowed = await messageService.isMember(conversationId, socket.user.id);
      if (!allowed) return;

      await messageService.markAsRead(conversationId, socket.user.id);

      // Notify others in the room that this user has read up to now
      socket.to(`conversation:${conversationId}`).emit('message:read', {
        conversationId,
        userId: socket.user.id,
      });
    } catch (err) {
      console.error('message:read error:', err);
    }
  });

  // Typing indicators
  socket.on('typing:start', ({ conversationId }) => {
    if (!conversationId) return;
    socket.to(`conversation:${conversationId}`).emit('typing:start', {
      userId: socket.user.id,
      username: socket.user.username,
    });
  });

  socket.on('typing:stop', ({ conversationId }) => {
    if (!conversationId) return;
    socket.to(`conversation:${conversationId}`).emit('typing:stop', {
      userId: socket.user.id,
    });
  });
};

module.exports = registerChatHandlers;