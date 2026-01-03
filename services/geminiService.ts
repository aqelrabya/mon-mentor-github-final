
import { GoogleGenAI } from "@google/genai";
import { Message } from "../types";

const SYSTEM_INSTRUCTION = `
Tu es un expert senior en Git et GitHub. Ta mission est de former un débutant pour qu'il devienne un expert ("Zéro à Héros").
- Sois encourageant, clair et pédagogique.
- Utilise des analogies simples pour expliquer les concepts complexes (comme l'analogie du colis pour git add/commit).
- Fournis toujours des exemples de commandes Git réelles.
- Réponds en français.
- Si l'utilisateur pose une question hors sujet, ramène-le doucement vers GitHub et le développement logiciel.
`;

export async function askMentor(prompt: string, history: Message[]) {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        { role: 'user', parts: [{ text: `Historique : ${JSON.stringify(history)}` }] },
        { role: 'user', parts: [{ text: prompt }] }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      }
    });

    return response.text || "Désolé, je n'ai pas pu générer de réponse. Réessaie !";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Oups, j'ai rencontré une erreur technique. Vérifie ta connexion.";
  }
}
