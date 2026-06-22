const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const { protect } = require('../middleware/auth');

router.post('/', protect, upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'Please upload a file' });
  }
  
  res.json({
    message: 'File uploaded successfully',
    url: `/uploads/${req.file.filename}`
  });
});

module.exports = router;
