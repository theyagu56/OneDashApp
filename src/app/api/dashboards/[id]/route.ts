import { NextResponse } from "next/server";
import { getDashboard } from "@/lib/db/queries";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const dashboard = await getDashboard(id);
  return NextResponse.json(dashboard);
}
