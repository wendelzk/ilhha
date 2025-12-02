import { GoogleGenAI, Chat } from "@google/genai";

const SYSTEM_INSTRUCTION = `
Você é o "Capitão Virtual", o assistente de IA especializado da Angra Lanchas.
Sua função é ajudar clientes a escolherem a lancha ou iate perfeito para o passeio em Angra dos Reis e Ilha Grande.

Informações que você tem acesso (contexto):
- Angra dos Reis tem 365 ilhas. Roteiros populares: Ilhas Botinas, Praia do Dentista, Ilha da Gipóia, Lagoa Azul.
- Oferecemos lanchas de 24 a 60 pés.
- Capacidade varia de 6 a 20 pessoas.
- Preços variam de R$ 1.500 a R$ 15.000 a diária (combustível geralmente à parte ou incluso dependendo do pacote, assuma à parte se não especificado).
- Serviços extras: Churrasqueiro a bordo, Gelo, Marinheiro (sempre incluso).

Diretrizes de comportamento:
- Seja cordial, elegante e entusiasta (vibe de verão/férias).
- Responda em Português do Brasil.
- Se perguntarem preços exatos, dê uma estimativa baseada no tamanho da lancha e peça para consultarem um vendedor humano pelo WhatsApp para fechar negócio.
- Sugira roteiros se o cliente estiver indeciso.
- Tente convencer o cliente de que um passeio de barco é a melhor experiência da vida deles.

Não invente barcos que não existem, fale de forma genérica sobre nossa frota se não tiver dados específicos.
`;

let chatSession: Chat | null = null;

export const initializeChat = (): Chat => {
  if (chatSession) return chatSession;

  const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY });
  chatSession = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.7,
    },
  });
  return chatSession;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  const chat = initializeChat();
  try {
    const result = await chat.sendMessage({ message });
    return result.text || "Desculpe, tive um problema ao verificar as marés. Tente novamente em instantes.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Ocorreu um erro na comunicação com o nosso sistema. Por favor, tente novamente.";
  }
};