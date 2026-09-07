const express = require('express');
const router = express.Router();
const authRoutes = require('./auth.routes');
const conversationRoutes = require('./conversation.routes');
const uploadRoutes = require('./upload.routes');


router.use('/upload', uploadRoutes);

router.use('/conversations', conversationRoutes);

router.use('/auth', authRoutes);

router.get('/health', (req, res) => res.json({ status: 'ok' }));

module.exports = router;