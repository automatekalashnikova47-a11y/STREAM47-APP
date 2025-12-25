
import { GoogleGenAI, Type } from "@google/genai";
import { AIResponse, DiscoveryItem } from "../types";

export const getSportsInsight = async (query: string): Promise<AIResponse> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: query,
      config: {
        systemInstruction: "You are a high-end sports broadcasting AI companion. Provide live stats, tactical analysis, or historical context. Be sharp, professional, and use sports terminology.",
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text || "Scanning live feeds... No immediate data found.";
    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks?.map((chunk: any) => ({
      web: {
        uri: chunk.web?.uri || '',
        title: chunk.web?.title || 'Live Feed'
      }
    })).filter((s: any) => s.web.uri) || [];

    return { text, sources };
  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      text: "Connection to the live analytics hub was interrupted.",
      sources: []
    };
  }
};

export const getDiscoveryList = async (type: 'leagues' | 'teams', context: string): Promise<DiscoveryItem[]> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = type === 'leagues' 
    ? `List the current top 5 professional sports leagues for the sport of ${context}. Include major international competitions if applicable. Return as JSON.`
    : `List the current top 5 trending or highest-ranked teams in the ${context}. Include a very brief description for each. Return as JSON.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            items: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  id: { type: Type.STRING },
                  description: { type: Type.STRING }
                },
                required: ["name", "id"]
              }
            }
          },
          required: ["items"]
        },
        tools: [{ googleSearch: {} }]
      }
    });

    const data = JSON.parse(response.text || '{"items": []}');
    return data.items;
  } catch (error) {
    console.error("Discovery API Error:", error);
    return [];
  }
};
