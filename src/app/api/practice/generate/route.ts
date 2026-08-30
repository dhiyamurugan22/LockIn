import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { getServerSession } from "next-auth/next";
import { GoogleGenAI, Type } from "@google/genai";

const prisma = new PrismaClient();
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await prisma.user.findUnique({ 
      where: { email: session.user.email },
      include: { progress: true }
    });

    if (!user || !user.progress) {
      return NextResponse.json({ error: "User or progress not found" }, { status: 404 });
    }

    const prompt = `You are an expert programming instructor. 
Create exactly 3 multiple-choice practice questions for a student with the following profile:
Teaching Style Preference: ${user.progress.teachingStyle}
Algorithm Knowledge Status: ${user.progress.algorithmPassed ? "Passed Basics" : "Needs Fundamentals"}
Learning Stage: ${user.progress.currentStage}

Each question should have exactly 4 options. Make the questions challenging but fair.
Include a detailed explanation for the correct answer.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-pro",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Exactly 4 string options"
              },
              correctAnswer: { type: Type.STRING },
              explanation: { type: Type.STRING },
              difficulty: { type: Type.STRING, description: "Easy, Medium, or Hard" },
              courseSubject: { type: Type.STRING, description: "E.g., Python, General, Algorithms" }
            },
            required: ["question", "options", "correctAnswer", "explanation", "difficulty", "courseSubject"]
          }
        }
      }
    });

    if (!response.text) {
      return NextResponse.json({ error: "Failed to generate practice questions" }, { status: 500 });
    }

    const questions = JSON.parse(response.text);

    // Save questions to database
    await prisma.practiceQuestion.createMany({
      data: questions.map((q: any) => ({
        question: q.question,
        options: JSON.stringify(q.options),
        correctAnswer: q.correctAnswer,
        explanation: q.explanation,
        difficulty: q.difficulty,
        courseSubject: q.courseSubject,
        userId: user.id
      }))
    });

    return NextResponse.json({ success: true, count: questions.length }, { status: 201 });
  } catch (error: any) {
    console.error("Practice Generation Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
