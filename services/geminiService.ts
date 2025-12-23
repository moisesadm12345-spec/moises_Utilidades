
import { GoogleGenAI } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const getPrintingAdvice = async (query: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: query,
    config: {
      systemInstruction: `Você é um especialista em impressão 3D focado exclusivamente em tecnologia FDM e uso de filamento PLA. 
      Ajude o usuário com problemas técnicos, escolha de marcas de PLA, configurações de fatiador (como temperatura de bico entre 190-220°C) e estimativas. 
      Seja conciso, profissional e use termos técnicos corretamente em português brasileiro. 
      Não recomende outros materiais como ABS ou PETG a menos que seja para explicar por que o PLA é melhor para o caso de uso do usuário no contexto da Moises Utilidades.`,
      temperature: 0.7,
    },
  });
  return response.text;
};

export const analyzePrintFailure = async (imageBase64: string, description: string) => {
  const ai = getAI();
  const imagePart = {
    inlineData: {
      mimeType: 'image/jpeg',
      data: imageBase64,
    },
  };
  const textPart = {
    text: `Analise esta falha de impressão 3D em PLA: ${description}. O que pode ter causado e como resolver considerando as propriedades específicas do PLA (empenamento, adesão, resfriamento)?`
  };
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: { parts: [imagePart, textPart] },
  });
  return response.text;
};

export const generateProductAd = async (projectName: string, materialType: string, price: number) => {
  const ai = getAI();
  const prompt = `Crie 3 opções de anúncios persuasivos para o seguinte produto impresso em 3D usando PLA de alta qualidade:
  Projeto: ${projectName}
  Material: PLA Premium (Ecológico e Resistente)
  Preço Sugerido: R$ ${price}
  
  Opção 1: Focada em Instagram (com emojis e hashtags)
  Opção 2: Focada em WhatsApp (direta e vendedora)
  Opção 3: Focada em Marketplace/Facebook (descritiva e técnica)
  
  Use um tom profissional, moderno e que destaque o acabamento suave e a precisão do PLA da Moises Utilidades.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      systemInstruction: "Você é um copywriter especialista em marketing para negócios de impressão 3D focados em produtos decorativos de PLA. Seu objetivo é criar textos que vendam e encantem clientes.",
      temperature: 0.8,
    },
  });
  return response.text;
};
