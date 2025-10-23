
import { GoogleGenAI } from "@google/genai";

// IMPORTANT: Do not hardcode the API key. It is assumed to be set in the environment.
// For this frontend-only example, we will use a placeholder.
// In a real application, this call would be made from a secure backend server.
const MOCK_API_KEY = "YOUR_API_KEY_HERE"; // Placeholder

const ai = new GoogleGenAI({ apiKey: MOCK_API_KEY });

export async function generateContent(prompt: string): Promise<string> {
  // This is a mocked implementation for demonstration purposes.
  // A real implementation would make a call to the Gemini API as shown below.
  if (MOCK_API_KEY === "YOUR_API_KEY_HERE") {
    console.warn("Gemini API key is not set. Using mocked response.");
    return new Promise(resolve => {
        setTimeout(() => {
            const mockResponse = {
                title: "Viaje Culinario a Japón",
                description: "Explora los sabores auténticos de Japón en este taller de cocina virtual. Aprenderemos a preparar sushi y ramen desde cero. ¡Una experiencia para todos los sentidos!"
            };
            resolve(JSON.stringify(mockResponse));
        }, 1000);
    });
  }

  // Real API call (uncomment and use on a backend)
  /*
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });
    
    // The .text property directly gives the string output.
    const text = response.text;
    if (!text) {
        throw new Error("Empty response from Gemini API");
    }
    return text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to generate content from Gemini API.");
  }
  */
}
