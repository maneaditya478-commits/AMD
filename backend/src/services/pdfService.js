const fs = require("fs");

const extractPDFText = async (filePath) => {
  try {
    const dataBuffer = fs.readFileSync(filePath);
    
    // Try loading pdf-parse this way to avoid the bug
    const pdfParse = require("pdf-parse/lib/pdf-parse.js");
    
    const data = await pdfParse(dataBuffer);

    if (!data.text || data.text.trim() === "") {
      throw new Error("No text found in PDF");
    }

    return data.text;

  } catch (error) {
    console.error("PDF Parse Error:", error);
    throw new Error("Failed to extract text from PDF");
  }
};

module.exports = { extractPDFText };