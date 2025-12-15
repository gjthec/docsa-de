import { GoogleGenAI } from "@google/genai";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found");
  }
  return new GoogleGenAI({ apiKey });
};

export const suggestClinicalContent = async (
  prompt: string,
  docType: string
): Promise<string> => {
  try {
    const ai = getClient();
    const fullPrompt = `Você é um assistente médico profissional. Gere um texto clínico técnico e conciso para um documento do tipo "${docType}".
    Contexto/Queixa: ${prompt}
    
    O texto deve ser profissional, direto e usar terminologia médica adequada. Não inclua cabeçalhos ou assinaturas, apenas o corpo do texto sugerido.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: fullPrompt,
    });

    return response.text || "Não foi possível gerar sugestão.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Erro ao conectar com a IA. Verifique sua chave de API.";
  }
};