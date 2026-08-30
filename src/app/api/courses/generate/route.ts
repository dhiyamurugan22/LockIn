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

    // Call Gemini to generate a personalized course syllabus
    const prompt = `You are an expert programming instructor. 
Create a 1-course programming syllabus for a student with the following profile:
Teaching Style Preference: ${user.progress.teachingStyle}
Algorithm Knowledge Status: ${user.progress.algorithmPassed ? "Passed Basics" : "Needs Fundamentals"}
Learning Stage: ${user.progress.currentStage}

The course should have a title, description, and exactly 3 modules. 
For each module, provide a title and a short summary of what it covers.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-pro",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            difficulty: { type: Type.STRING },
            modules: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  summary: { type: Type.STRING },
                },
                required: ["title", "summary"]
              }
            }
          },
          required: ["title", "description", "difficulty", "modules"]
        }
      }
    });

    if (!response.text) {
      return NextResponse.json({ error: "Failed to generate syllabus" }, { status: 500 });
    }

    const syllabus = JSON.parse(response.text);

    // Save the generated course and modules to the database
    const course = await prisma.course.create({
      data: {
        title: syllabus.title,
        description: syllabus.description,
        difficulty: syllabus.difficulty,
        userId: user.id,
        modules: {
          create: syllabus.modules.map((m: any, index: number) => ({
            title: m.title,
            summary: m.summary,
            order: index + 1
          }))
        }
      },
      include: { modules: true }
    });

    return NextResponse.json(course, { status: 201 });
  } catch (error: any) {
    console.error("Course Generation Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
