import { GoogleGenAI, Type, Schema } from "@google/genai";
import { SceneData, INITIAL_SCENE_DATA } from "../types";

// Define the schema strictly matching the SceneData interface
const sceneSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    version: { type: Type.STRING, enum: ["1.0"] },
    prompt: {
      type: Type.OBJECT,
      properties: {
        description: { type: Type.STRING, description: "Detailed description of the scene action and setting." },
        character: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING, description: "Name of the character." },
            appearance: { type: Type.STRING, description: "Visual appearance, clothing, and expression." },
          },
          required: ["name", "appearance"],
        },
        dialog: {
          type: Type.OBJECT,
          properties: {
            text: { type: Type.STRING, description: "Spoken lines by the character." },
            tone: { type: Type.STRING, description: "Emotional tone of the voice." },
          },
          required: ["text", "tone"],
        },
        style: {
          type: Type.OBJECT,
          properties: {
            camera: { type: Type.STRING, description: "Camera type or lens feeling." },
            lighting: { type: Type.STRING, description: "Lighting setup description." },
            color_grade: { type: Type.STRING, description: "Color palette or grading style." },
          },
          required: ["camera", "lighting", "color_grade"],
        },
        motion: {
          type: Type.OBJECT,
          properties: {
            camera_movement: { type: Type.STRING, description: "How the camera moves in the shot." },
          },
          required: ["camera_movement"],
        },
      },
      required: ["description", "character", "dialog", "style", "motion"],
    },
  },
  required: ["version", "prompt"],
};

export const generateSceneFromIdea = async (idea: string): Promise<SceneData> => {
  if (!process.env.API_KEY) {
    console.warn("API Key not found, returning initial data.");
    return INITIAL_SCENE_DATA;
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Transform the following creative idea into a structured video scene prompt JSON. 
      
      Idea: "${idea}"
      
      Ensure the description is vivid and the style matches the mood of the idea.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: sceneSchema,
        temperature: 0.7,
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as SceneData;
    }
    
    throw new Error("No response text from Gemini");

  } catch (error) {
    console.error("Gemini Generation Error:", error);
    throw error;
  }
};