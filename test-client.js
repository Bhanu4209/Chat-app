const { io } = require('socket.io-client');

const TOKEN = 'PASTE_YOUR_JWT_HERE';
const CONVERSATION_ID = 1; // use a real conversation id from your DB

const socket = io('http://localhost:5000', {
  auth: { token: TOKEN },
});

socket.on('connect', () => {
  console.log('Connected:', socket.id);
  socket.emit('conversation:join', { conversationId: CONVERSATION_ID });

  setTimeout(() => {
    socket.emit('message:send', {
      conversationId: CONVERSATION_ID,
      content: 'Hello from test client!',
    });
  }, 1000);
});

socket.on('message:new', (msg) => {
  console.log('New message:', msg.content, 'from', msg.sender.username);
});

socket.on('error', (err) => console.error('Socket error:', err));