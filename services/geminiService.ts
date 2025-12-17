import { GoogleGenAI, Type, Schema } from "@google/genai";
import { ShootPlan } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const shootPlanSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    conceptTitle: {
      type: Type.STRING,
      description: "A creative title for the photoshoot concept.",
    },
    moodDescription: {
      type: Type.STRING,
      description: "A brief description of the visual mood, lighting, and atmosphere.",
    },
    shotList: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "List of 5 specific photography shot compositions.",
    },
    droneManeuvers: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "List of 3 specific drone camera movements or angles.",
    },
    equipmentRecommendation: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "List of recommended lenses or gear for this specific style.",
    },
  },
  required: ["conceptTitle", "moodDescription", "shotList", "droneManeuvers", "equipmentRecommendation"],
};

export const generateShootPlan = async (
  eventType: string,
  location: string,
  style: string
): Promise<ShootPlan> => {
  try {
    const prompt = `
      Act as a world-class Creative Director for a high-end photography and videography studio called 'LensaLangit'.
      Create a detailed production plan for a client request.
      
      Client Details:
      - Event/Subject: ${eventType}
      - Location/Setting: ${location}
      - Desired Style/Vibe: ${style}
      
      Provide a creative concept, specific shot list, drone flight path suggestions, and gear advice.
      Output must be in Indonesian.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: shootPlanSchema,
        systemInstruction: "You are an expert cinematographer and photographer AI assistant. Output strictly valid JSON.",
      },
    });

    if (response.text) {
      // Clean potential markdown formatting often returned by LLMs
      const cleanedText = response.text.replace(/```json|```/g, '').trim();
      return JSON.parse(cleanedText) as ShootPlan;
    }
    
    throw new Error("No data returned from AI");
  } catch (error) {
    console.error("Error generating plan:", error);
    throw error;
  }
};