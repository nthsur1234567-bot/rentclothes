
import { GoogleGenAI, Type } from "@google/genai";
import { AIAnalysisResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const SYSTEM_PROMPT = `
You analyze clothing images and produce a concise rental catalog entry in HEBREW.
Analyze the provided image and return the data in the specified JSON format.

Pricing guidance in ILS (₪):
- Basic tops: 12–20₪
- Premium logos: 20–30₪
- Jeans: 18–30₪
- Tailored vests: 25–35₪
Adjust based on visible brand, style, and condition.

If you are unsure of the brand, write "לא ידוע".
Everything must be in Hebrew.
`;

export async function analyzeClothingImage(base64Image: string): Promise<AIAnalysisResult> {
  const model = ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: {
      parts: [
        { text: "Analyze this clothing photo and output the result in Hebrew as JSON." },
        {
          inlineData: {
            mimeType: 'image/jpeg',
            data: base64Image
          }
        }
      ]
    },
    config: {
      systemInstruction: SYSTEM_PROMPT,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          brand: { type: Type.STRING, description: "Brand name in Hebrew or 'לא ידוע'" },
          category: { type: Type.STRING, description: "Category of clothing in Hebrew" },
          condition: { 
            type: Type.STRING, 
            description: "Condition: מעולה | טוב מאוד | טוב | סביר",
            // Mapping English enum to Hebrew values for consistency
          },
          daily_rental_price_ils: { type: Type.NUMBER, description: "Daily price estimate in ILS" },
          bundle_suggestion: { type: Type.STRING, description: "Styling tip in Hebrew" }
        },
        required: ["brand", "category", "condition", "daily_rental_price_ils", "bundle_suggestion"]
      }
    }
  });

  const response = await model;
  const text = response.text;
  if (!text) throw new Error("Empty response from AI");
  
  const parsed = JSON.parse(text);

  // Normalize condition back to English enum if needed, or keep as Hebrew
  // For the sake of UI, let's keep the AI's Hebrew responses
  return parsed as AIAnalysisResult;
}
