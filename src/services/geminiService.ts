import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const getFinancialTip = async (balance: number, kycStatus: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are a financial advisor for a Nigerian fintech app called DataHub Africa. 
      The user has a balance of ₦${balance.toLocaleString('en-NG')} and their KYC status is ${kycStatus}. 
      Give a short, helpful, and encouraging financial tip (max 2 sentences) relevant to the Nigerian economy or utility management.`,
    });
    return response.text;
  } catch (error) {
    console.error("Error fetching financial tip:", error);
    return "Stay smart with your spending. DataHub Africa is here to help you manage your utilities efficiently.";
  }
};
