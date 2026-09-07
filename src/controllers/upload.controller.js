const catchAsync = require('../utils/catchAsync');

const uploadFile = catchAsync(async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: 'No file uploaded' });
  }

  const fileUrl = `/uploads/messages/${req.file.filename}`;
  const attachmentType = req.file.mimetype.startsWith('image/') ? 'image' : 'file';

  res.status(200).json({
    success: true,
    data: { url: fileUrl, type: attachmentType, originalName: req.file.originalname },
  });
});

module.exports = { uploadFile };