import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface PostSuggestion {
  content: string;
  bestPlatforms: string[];
  hashtags: string[];
  engagementTip: string;
}

export async function suggestContent(topic: string): Promise<PostSuggestion> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate a social media post suggestion for the topic: "${topic}". Provide the content, recommended platforms, relevant hashtags, and a tip for boosting engagement.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            content: { type: Type.STRING },
            bestPlatforms: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            },
            hashtags: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            },
            engagementTip: { type: Type.STRING }
          },
          required: ["content", "bestPlatforms", "hashtags", "engagementTip"]
        }
      }
    });

    const text = response.text || '{}';
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    const cleanedJson = jsonMatch ? jsonMatch[0] : text;
    
    return JSON.parse(cleanedJson) as PostSuggestion;
  } catch (error) {
    console.error("Gemini Suggestion Error:", error);
    throw error;
  }
}

export async function optimizePost(content: string, platform: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Optimize this social media post for ${platform}: "${content}". Only return the optimized version without extra text.`,
    });
    return response.text || content;
  } catch (error) {
    console.error("Gemini Optimization Error:", error);
    return content;
  }
}
