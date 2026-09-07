require('dotenv').config();
const http = require('http');
const { Server } = require('socket.io');
const app = require('./app');
const { sequelize } = require('./models');
const initSocket = require('./sockets');

//const sequelize = require('./config/db');

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*' },
});

initSocket(io);

const PORT = process.env.PORT || 5000;



sequelize
  .sync() // use { alter: true } while developing if you change models often
  .then(() => {
    console.log('MySQL connected & models synced');
    server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => console.error('DB connection error:', err));