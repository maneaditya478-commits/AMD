const express = require('express');
const multer = require('multer');
const fs = require('fs');
const { processDocument } = require('../controllers/documentController');

const router = express.Router();

const uploadDir = 'uploads';
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }
});

// 🔥 KEEP SAME ROUTE
router.post('/simplify', upload.single('document'), processDocument);

module.exports = router;