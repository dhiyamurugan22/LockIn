import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

export async function POST(req: NextRequest) {
  try {
    const { text, targetLang } = await req.json();

    if (!text || !targetLang) {
      return NextResponse.json({ error: "Text and targetLang are required" }, { status: 400 });
    }

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    
    const prompt = `Translate the following text into ${targetLang}. Return ONLY the translated text without quotes or markdown:\n\n${text}`;
    
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    return NextResponse.json({ translatedText: response.text });
  } catch (error: any) {
    console.error("Translation Error:", error);
    return NextResponse.json({ error: "Failed to translate" }, { status: 500 });
  }
}
