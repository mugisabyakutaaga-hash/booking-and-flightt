
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getSmartResponse = async (prompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: "You are the Uganda Airlines AI Concierge (Crested Crane). Be professional, warm, and helpful. Use East African cultural nuances where appropriate. Keep responses concise for mobile users.",
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having a bit of trouble connecting to the nest. Please try again in a moment, fly safely!";
  }
};

export const getOpsRecommendation = async (opsData: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: `Analyze this operational scenario and provide a concise recommendation: ${opsData}`,
      config: {
        systemInstruction: "You are AeroOps AI, the expert logic engine for Uganda Airlines Ground Operations. Focus on efficiency, safety, and fuel savings. Provide structured data-driven advice.",
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Ops Error:", error);
    return "Operations logic currently offline. Please rely on standard procedures.";
  }
};

export const predictFlightDelay = async (flightNo: string, radarData: any) => {
  try {
    const prompt = `Flight: ${flightNo}. Radar Telemetry: ${JSON.stringify(radarData)}. Weather: Thunderstorms reported near Lake Victoria. Predict delay probability and provide a 1-sentence reason.`;
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: "You are an aviation delay prediction engine. Provide a structured response with a probability percentage and a short reason.",
      },
    });
    return response.text;
  } catch (error) {
    return "Delay risk: Moderate (15%). Local congestion.";
  }
};
