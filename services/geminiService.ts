
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getArtHistoryFact = async (topic: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Jelaskan secara singkat dan menarik tentang sejarah seni: ${topic} dalam Bahasa Indonesia. Berikan satu fakta unik yang jarang diketahui orang.`,
    });
    return response.text;
  } catch (error) {
    console.error("Error fetching art history fact:", error);
    return "Maaf, kami tidak bisa menghubungi kurator AI kami saat ini.";
  }
};

export const analyzeDrawing = async (imageBase64: string) => {
  try {
    const imagePart = {
      inlineData: {
        mimeType: 'image/png',
        data: imageBase64,
      },
    };
    const textPart = {
      text: "Anda adalah seorang kritikus seni profesional. Berdasarkan gambar yang saya buat ini, berikan pujian yang membangun dan sarankan satu gaya seni sejarah yang mirip dengan goresan saya. Gunakan Bahasa Indonesia."
    };
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: { parts: [imagePart, textPart] },
    });
    return response.text;
  } catch (error) {
    console.error("Error analyzing drawing:", error);
    return "Gambar yang menarik! Teruslah berkarya.";
  }
};
