import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { getServerSession } from "next-auth/next";

const prisma = new PrismaClient();

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const data = await req.json();

    const user = await prisma.user.findUnique({ where: { email: session.user.email } });
    if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

    const progress = await prisma.progress.upsert({
      where: { userId: user.id },
      update: {
        currentStage: data.currentStage || "onboarding",
        teachingStyle: data.teachingStyle || "Moderate",
        algorithmPassed: data.algorithmPassed || false
      },
      create: {
        userId: user.id,
        currentStage: data.currentStage || "onboarding",
        teachingStyle: data.teachingStyle || "Moderate",
        algorithmPassed: data.algorithmPassed || false
      }
    });

    return NextResponse.json(progress);
  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
