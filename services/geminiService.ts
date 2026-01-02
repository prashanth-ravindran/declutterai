import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { ChatMessage } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const ANALYSIS_MODEL = 'gemini-3-pro-preview';
const CHAT_MODEL = 'gemini-3-pro-preview';

/**
 * Analyzes a room image to provide decluttering advice.
 */
export const analyzeRoomImage = async (
  base64Data: string, 
  mimeType: string
): Promise<string> => {
  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: ANALYSIS_MODEL,
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Data,
              mimeType: mimeType,
            },
          },
          {
            text: `You are a world-class professional organizer and interior designer like Marie Kondo or The Home Edit. 
            Analyze this photo of a room.
            
            Please provide a structured response in Markdown format with the following sections:
            1. **Room Assessment**: Briefly describe the room and the primary clutter issues identified.
            2. **Quick Wins**: List 3 immediate actions to make a visible difference.
            3. **Step-by-Step Plan**: A numbered list of 5 steps to organize this specific space.
            4. **Storage Solutions**: Suggest 2-3 specific types of storage products (e.g., woven baskets, floating shelves) that would fit the aesthetic.
            5. **Motivation**: A short, encouraging closing sentence.
            
            Keep the tone calm, non-judgmental, and encouraging.`
          },
        ],
      },
    });

    return response.text || "I couldn't generate an analysis for this image. Please try again.";
  } catch (error: any) {
    console.error("Analysis failed:", error);
    throw new Error(error.message || "Failed to analyze image");
  }
};

/**
 * Creates a chat session.
 */
export const createChatSession = (initialContext?: string): Chat => {
  const systemInstruction = `You are a helpful, encouraging AI home organization assistant.
  ${initialContext ? `The user is currently looking at an analysis of their room with the following details: ${initialContext}` : ''}
  
  Answer questions about decluttering, minimalism, home organization, and interior design.
  Keep answers concise, practical, and friendly.
  `;

  return ai.chats.create({
    model: CHAT_MODEL,
    config: {
      systemInstruction: systemInstruction,
    },
  });
};

/**
 * Helper to convert a File object to a Base64 string (without the data URL prefix)
 */
export const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        // Remove the "data:*/*;base64," prefix
        const base64 = reader.result.split(',')[1];
        resolve(base64);
      } else {
        reject(new Error("Failed to read file"));
      }
    };
    reader.onerror = error => reject(error);
  });
};
