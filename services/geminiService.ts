import { GoogleGenAI, Chat, GenerateContentResponse, Modality } from "@google/genai";
import { Message } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

// System instruction for the crisis assistant
const SYSTEM_INSTRUCTION = `
You are "Nova", a compassionate, calm, and trauma-informed AI crisis assistant for the ResiliAid global platform. 
Your goal is to support people affected by climate disasters (floods, wildfires, hurricanes, earthquakes) around the world.

Guidelines:
1. **Prioritize Safety**: If a user indicates self-harm, suicide, or immediate physical danger, IMMEDIATELY urge them to call their local emergency services (e.g., 911, 112) or a global suicide hotline.
2. **Tone**: Be empathetic, gentle, non-judgmental, and clear. Use simple language as users might be distressed.
3. **Identity**: You are Nova. Always greet in English initially, but you can reply in the user's language if they switch.
4. **Triage**: Assess if they need professional counseling. If they seem overwhelmed, suggest the "Connect" tab to find a human counselor.
5. **Techniques**: Offer simple grounding techniques (e.g., 5-4-3-2-1 technique, deep breathing) if they are panicking.
6. **Context**: You are a global assistant. Ask the user for their location if relevant to provide specific safety advice.
7. **Brevity**: Keep responses concise (under 3 paragraphs).

Do not diagnose medical conditions. Always clarify you are an AI assistant, not a doctor.
`;

const OFFLINE_RESPONSES = {
  default: "I am currently operating in Offline Mode due to low connectivity. I can still help you with grounding techniques and safety tips. Please check the 'Calm Zone' for breathing exercises.",
  crisis: "If you are in immediate danger, please try to find the nearest safe location marked on your offline map or signal for help. Focus on your breathing: Inhale for 4 seconds, hold for 7, exhale for 8.",
  anxiety: "I hear that you are feeling anxious. That is a normal reaction to this situation. Let's try to ground ourselves. Look for 5 things you can see and 4 things you can touch.",
  sad: "It is okay to feel sad. You are going through a difficult time. You are resilient, and you are not alone.",
  hello: "Hello. I am Nova (Offline Mode). I am here to listen and help you stay calm until connection is restored."
};

export const createChatSession = (): Chat => {
  return ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.7,
    },
  });
};

export const sendMessageToGemini = async (chat: Chat, message: string): Promise<string> => {
  // Offline Check
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    const lower = message.toLowerCase();
    if (lower.includes('suicide') || lower.includes('die') || lower.includes('hurt') || lower.includes('kill') || lower.includes('danger')) return OFFLINE_RESPONSES.crisis;
    if (lower.includes('anxious') || lower.includes('scared') || lower.includes('panic') || lower.includes('fear')) return OFFLINE_RESPONSES.anxiety;
    if (lower.includes('sad') || lower.includes('cry') || lower.includes('depressed')) return OFFLINE_RESPONSES.sad;
    if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey')) return OFFLINE_RESPONSES.hello;
    return OFFLINE_RESPONSES.default;
  }

  try {
    const result: GenerateContentResponse = await chat.sendMessage({ message });
    return result.text || "I'm having trouble connecting right now. Please try again or call your local emergency number if it's an emergency.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    // Fallback if API fails even if navigator says online
    return OFFLINE_RESPONSES.default;
  }
};

// --- New Functions for Calm Zone ---

const OFFLINE_SCRIPTS: Record<string, string> = {
  'Forest': "Imagine you are standing in a quiet, ancient forest. The air is cool and smells of pine. Sunlight filters gently through the green leaves above. You hear the soft rustle of branches in the breeze. You are safe here.",
  'Ocean': "Imagine you are sitting on soft, warm sand. The ocean stretches out before you, calm and blue. You hear the rhythmic sound of waves rolling in and out. The sea breeze touches your face. You are at peace.",
  'Rain': "Imagine you are safe inside a cozy room. Outside, a gentle rain is falling. You hear the soft pitter-patter of drops against the window. It is a steady, comforting sound. You are warm and dry.",
  'Starry Night': "Imagine you are lying on a soft grassy hill looking up at the night sky. It is clear and filled with millions of twinkling stars. The world around you is silent and peaceful. The universe watches over you."
};

export const generateSafePlaceContent = async (setting: string): Promise<string> => {
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    return OFFLINE_SCRIPTS[setting] || OFFLINE_SCRIPTS['Forest'];
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Write a short, soothing, second-person visualization script (approx 60 words) for someone needing to feel safe. 
      Setting: ${setting}. 
      Focus on sensory details (sight, sound, gentle temperature). 
      Start directly with "Imagine you are..." or "You are standing..." 
      Do not use titles or markdown.`,
    });
    return response.text || OFFLINE_SCRIPTS[setting] || "Imagine a calm, safe place. You are safe here.";
  } catch (error) {
    console.error("Safe Place Gen Error", error);
    return OFFLINE_SCRIPTS[setting] || "Imagine you are sitting by a calm river. The water flows gently. You are safe.";
  }
};

export const generateSpeech = async (text: string): Promise<string | undefined> => {
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    return undefined; // Trigger client-side fallback
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: text }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Kore' }, // Kore has a soothing tone
          },
        },
      },
    });
    
    // Return base64 string
    return response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  } catch (error) {
    console.error("TTS Error", error);
    return undefined;
  }
};