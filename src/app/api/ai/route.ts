import { NextResponse } from "next/server";
import { generateTileIntent } from "@/lib/ai/ai-service";

export async function POST(request: Request) {
  const body = await request.json();
  const intent = await generateTileIntent({
    prompt: body.prompt,
    provider: body.provider,
    selectedTile: body.selectedTile,
  });

  return NextResponse.json({ intent });
}
