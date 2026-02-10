
import { GoogleGenAI, Type } from "@google/genai";

// Initialize the GoogleGenAI instance using the API key from environment variables as required by guidelines.
const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

// Fix: Added missing export for nameMyBurger used in BurgerLab.tsx
/**
 * Generates a creative name and description for a custom burger combination.
 * Uses JSON response schema to ensure the model returns structured data.
 */
export const nameMyBurger = async (ingredients: string[]) => {
  try {
    const ai = getAI();
    const activeIngredients = ingredients.filter(Boolean).join(', ');
    
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Create a creative, gourmet name and a short mouth-watering description for a burger made with these ingredients: ${activeIngredients}.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: {
              type: Type.STRING,
              description: "A creative and catchy name for the burger.",
            },
            note: {
              type: Type.STRING,
              description: "An enticing, gourmet-style menu description.",
            },
          },
          required: ["name", "note"],
        },
      },
    });

    // Access the text property directly (not as a method) as per SDK rules.
    const jsonStr = (response.text || "{}").trim();
    return JSON.parse(jsonStr);
  } catch (error) {
    console.error("Burger Lab Error:", error);
    return { 
      name: "The Lab Special", 
      note: "A unique combination of fresh ingredients, flame-grilled to perfection by our virtual chef." 
    };
  }
};

/**
 * Gets a sophisticated bistro recommendation from the chef at CampoBello Bistro.
 */
export const getBistroRecommendation = async (preference: string) => {
  try {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `The guest is looking for: "${preference}". As the head sommelier/chef at CampoBello Bistro (Anchorage's premier French/Italian/Mediterranean restaurant), recommend a dish from our repertoire (like Chioppino, Clams Vongolé, or Filet Mignon) and suggest a perfect wine or port pairing. Keep the tone sophisticated, elegant, and welcoming. Max 50 words.`,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Our signature Shrimp and Scallops Florentine paired with a crisp Pinot Grigio is an excellent choice for this afternoon.";
  }
};

/**
 * Provides a high-end wine pairing note for a specific dish.
 */
export const getPairingNote = async (dishName: string) => {
  try {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Suggest a high-end wine pairing for the dish: "${dishName}". Explain why the flavor profiles complement each other in a gourmet style. 1-2 sentences.`,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Pairing Error:", error);
    return "This dish pairs elegantly with our reserve selection of European wines.";
  }
};
