require('dotenv').config();
const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const analyzeDocument = async (text) => {
  try {
    if (!text || typeof text !== "string") {
      throw new Error("Invalid document text");
    }

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      temperature: 0.2,
      max_tokens: 2000, // prevent excessive usage
      messages: [
        {
          role: "system",
          content:
            "You are a legal and government form expert AI. Always return STRICT valid JSON only. No explanation text.",
        },
        {
          role: "user",
          content: `
Analyze the provided legal document and return STRICT JSON in this format:

{
  "summary": "Simplified plain English summary",
  "important_clauses": ["Important clauses"],
  "risk_clauses": [
    {
      "clause": "Risky clause text",
      "reason": "Why it is risky",
      "category": "Penalty | Termination | Arbitration | Interest Rate | Other"
    }
  ],
  "risk_score": "Low | Medium | High",
  "checklist": ["Things to check before signing"],
  "translation_hindi": "Hindi translation of summary"
}

Return ONLY valid JSON.

Document:
${text.substring(0, 15000)}
          `,
        },
      ],
    });

    const outputText = completion.choices?.[0]?.message?.content;

    if (!outputText) {
      throw new Error("Empty AI response");
    }

    // Strict JSON parse attempt
    let parsed;

    try {
      parsed = JSON.parse(outputText);
    } catch {
      const jsonMatch = outputText.match(/\{[\s\S]*\}/);
      if (!jsonMatch) throw new Error("Invalid AI response format");
      parsed = JSON.parse(jsonMatch[0]);
    }

    return parsed;

  } catch (error) {
    console.error("Groq Error:", error.message);
    throw new Error("AI processing failed");
  }
};

module.exports = { analyzeDocument };