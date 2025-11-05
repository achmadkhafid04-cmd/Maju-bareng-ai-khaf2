import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);

const fileToGenerativePart = (file) => {
  if (!file || !file.buffer || !file.mimetype) {
    throw new Error("Objek file tidak valid.");
  }
  
  return {
    inlineData: {
      data: file.buffer.toString('base64'),
      mimeType: file.mimetype,
    },
  };
};

export const generateContent = async (req, res) => {
  
  console.log("API Key yang sedang dibaca server:", process.env.GOOGLE_API_KEY);
  // ----------------------------------------

  try {
    const { prompt } = req.body;
    const file = req.file;

    if (!prompt && !file) {
      return res.status(400).json({ error: "Prompt atau file harus disediakan." });
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash-latest' });

    const parts = [];

    if (file) {
      parts.push(fileToGenerativePart(file));
    }

    if (prompt) {
      parts.push({ text: prompt });
    }

    const result = await model.generateContent({ contents: [{ parts }] });
    const response = await result.response;
    const text = response.text();
    res.status(200).json({
      success: true,
      data: text, 
    });

  } catch (error) {
    console.error("Error saat generate konten:", error);
    res.status(500).json({ 
      success: false,
      error: "Gagal menghasilkan konten dari Gemini." 
    });
  }
};