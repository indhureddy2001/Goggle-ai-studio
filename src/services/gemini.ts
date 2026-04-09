import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface Caption {
  style: string;
  text: string;
}

export async function generateCaptions(imageBase64: string, mimeType: string): Promise<Caption[]> {
  const prompt = `Analyze this image and generate 5 different styles of captions for social media (Instagram, Twitter, etc.). 
  The styles should be:
  1. Creative: Unique and imaginative.
  2. Funny: Humorous or witty.
  3. Professional: Clean and formal.
  4. Poetic: Emotional or lyrical.
  5. Short: Minimalist and punchy.

  Return the result as a JSON array of objects with 'style' and 'text' properties.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          parts: [
            {
              inlineData: {
                data: imageBase64,
                mimeType: mimeType,
              },
            },
            {
              text: prompt,
            },
          ],
        },
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              style: { type: Type.STRING },
              text: { type: Type.STRING },
            },
            required: ["style", "text"],
          },
        },
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text);
  } catch (error) {
    console.error("Error generating captions:", error);
    throw error;
  }
}
