import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/db/prisma";
import { createTile } from "@/lib/dashboard/create-tile";
import { updateTile } from "@/lib/dashboard/update-tile";

const toJson = (value: unknown) => value as Prisma.InputJsonValue;

export async function POST(request: Request) {
  const body = await request.json();
  const tile = updateTile(createTile(body.dashboardId, body.type), {
    title: body.title,
    config: {
      ...body.config,
      title: body.title ?? body.config?.title,
    },
    layout: body.layout,
  });

  try {
    await prisma.tile.create({
      data: {
        id: tile.id,
        dashboardId: tile.dashboardId,
        type: tile.type,
        title: tile.title,
        config: toJson(tile.config),
        layout: toJson(tile.layout),
      },
    });
  } catch {
    return NextResponse.json(tile);
  }

  return NextResponse.json(tile);
}
