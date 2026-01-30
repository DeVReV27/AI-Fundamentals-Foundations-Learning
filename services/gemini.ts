
import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from '../types';

export async function sendMessageToGemini(history: ChatMessage[], prompt: string): Promise<string> {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    return "API key not found. Please ensure the environment is configured correctly.";
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    // Filter out parts for Gemini 3
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: "You are an AI Tutor for a course called 'Foundations and Frontiers of Generative AI'. Your goal is to help beginners understand LLMs, prompt engineering, and 'vibe coding'. Be encouraging, clear, and use simple analogies. If asked about building, suggest using Gemini, Loveable, or Replit.",
      },
    });

    // Note: In a real app, we'd pass history to the session.
    // For this simplified helper, we'll just send the latest message.
    const response = await chat.sendMessage({ message: prompt });
    return response.text || "I'm sorry, I couldn't generate a response.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error: " + (error instanceof Error ? error.message : "An unknown error occurred.");
  }
}
