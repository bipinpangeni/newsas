import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAgentResponse } from "@/lib/ai";

export async function POST(request: Request) {
  try {
    const { agentId, message } = await request.json();

    if (!agentId || !message) {
      return NextResponse.json(
        { error: "Missing agentId or message" },
        { status: 400 }
      );
    }

    const agent = await prisma.agent.findUnique({
      where: { id: agentId },
    });

    if (!agent) {
      return NextResponse.json(
        { error: "Agent not found" },
        { status: 404 }
      );
    }

    const aiResponse = await getAgentResponse(
      agent.instructions,
      agent.personality,
      message
    );

    // Update message count (simple analytics)
    await prisma.agent.update({
      where: { id: agentId },
      data: { msgCount: { increment: 1 } },
    });

    return NextResponse.json({ response: aiResponse });
  } catch (error) {
    console.error("Chat API Error:", error);
    return NextResponse.json(
      { error: "Failed to process chat" },
      { status: 500 }
    );
  }
}
