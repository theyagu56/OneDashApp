import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/db/prisma";

const toJson = (value: unknown) => value as Prisma.InputJsonValue;

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const patch = await request.json();

  try {
    const tile = await prisma.tile.update({
      where: { id },
      data: {
        title: patch.title,
        config: patch.config ? toJson(patch.config) : undefined,
        layout: patch.layout ? toJson(patch.layout) : undefined,
        updatedAt: new Date(),
      },
    });

    return NextResponse.json(tile);
  } catch {
    return NextResponse.json({ ok: true });
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  try {
    await prisma.tile.delete({ where: { id } });
  } catch {
    return new NextResponse(null, { status: 204 });
  }
  return new NextResponse(null, { status: 204 });
}
