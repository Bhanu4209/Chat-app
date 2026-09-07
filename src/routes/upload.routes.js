const express = require('express');
const router = express.Router();
const upload = require('../config/multer');
const authMiddleware = require('../middlewares/auth.middleware');
const uploadController = require('../controllers/upload.controller');

router.post('/', authMiddleware, upload.single('file'), uploadController.uploadFile);
router.use((err, req, res, next) => {
  if (err) {
    return res.status(400).json({ success: false, message: err.message });
  }
  next();
});

module.exports = router;