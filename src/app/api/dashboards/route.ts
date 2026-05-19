import { NextResponse } from "next/server";
import { listDashboards } from "@/lib/db/queries";

export async function GET() {
  const dashboards = await listDashboards();
  return NextResponse.json(dashboards);
}
