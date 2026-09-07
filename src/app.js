const express = require('express');
const cors = require('cors');
const routes = require('./routes');
const errorMiddleware = require('./middlewares/error.middleware');
const { apiLimiter } = require('./middlewares/rateLimiter.middleware');
const path = require('path');
const app = express();



app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

app.use('/api', apiLimiter);
app.use('/api', routes);

app.use(cors());
app.use(express.json());

app.use('/api', routes);

app.use(errorMiddleware);

module.exports = app;