const fs = require('fs');
const { extractPDFText } = require('../services/pdfService');
const { analyzeDocument } = require('../services/aiService');

const processDocument = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }

  const filePath = req.file.path;

  try {
    const text = await extractPDFText(filePath);

    const result = await analyzeDocument(text);

    fs.unlinkSync(filePath);

    res.json(result);

  } catch (error) {
    console.error("Error processing document:", error);

    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    res.status(500).json({
      error: 'Error processing document',
      details: error.message
    });
  }
};

module.exports = { processDocument };