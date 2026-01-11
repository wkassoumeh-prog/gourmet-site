
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getCateringSuggestion = async (guests: number, eventType: string, preferences: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Handel als ein erfahrener Catering-Experte für Gourmet Art Catering. 
      Ein Kunde plant ein Event:
      Gäste: ${guests}
      Art: ${eventType}
      Wünsche: ${preferences}
      
      Erstelle einen kurzen, eleganten Menüvorschlag im Stil von Gourmet Art (frisch, regional, hochwertig). 
      Antworte auf Deutsch. Halte es prägnant und einladend.`,
      config: {
        temperature: 0.7,
        topP: 0.95,
      }
    });

    return response.text;
  } catch (error) {
    console.error("Error fetching Gemini suggestion:", error);
    return "Entschuldigung, unser KI-Assistent ist gerade in der Küche. Bitte kontaktieren Sie uns direkt für ein Angebot!";
  }
};
