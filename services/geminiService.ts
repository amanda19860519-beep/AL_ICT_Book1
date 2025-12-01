import { GoogleGenAI } from "@google/genai";

// Initialize Gemini
// NOTE: In a real app, strict error handling for missing API key is needed.
const apiKey = process.env.API_KEY || ''; 
const ai = new GoogleGenAI({ apiKey });

export const explainConcept = async (question: string, answer: string): Promise<string> => {
  if (!apiKey) return "API Key not configured.";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Explain the following computer science concept to a student simply.
      
      Question: ${question}
      Answer: ${answer}
      
      Provide a brief, clear explanation (max 100 words) of why this is the correct answer.`,
    });
    return response.text || "No explanation available.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Unable to fetch explanation at this time.";
  }
};

export const chatWithTutor = async (history: {role: string, parts: {text: string}[]}[], message: string): Promise<string> => {
  if (!apiKey) return "API Key not configured.";
  
  try {
    // We construct a simple chat request using generateContent for simplicity and statelessness in this service wrapper,
    // or we can use the chat API. Let's use the Chat API for better context.
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      history: history,
      config: {
        systemInstruction: "You are a helpful Computer Science tutor. Keep answers concise and encouraging."
      }
    });

    const response = await chat.sendMessage({ message });
    return response.text || "I didn't catch that.";
  } catch (error) {
    console.error("Chat Error:", error);
    return "The tutor is currently offline (API Error).";
  }
};