import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    message: "Scheduling primitives are modeled and ready for future background execution.",
  });
}
