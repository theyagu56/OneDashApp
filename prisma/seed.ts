import { PrismaClient, type Prisma } from "@prisma/client";
import { getSampleDashboards } from "../src/lib/dashboard/default-tiles";

const prisma = new PrismaClient();

const toJson = (value: unknown) => value as Prisma.InputJsonValue;

async function main() {
  const dashboards = getSampleDashboards();

  for (const dashboard of dashboards) {
    await prisma.dashboard.upsert({
      where: { id: dashboard.id },
      update: {
        name: dashboard.name,
        description: dashboard.description,
        accent: dashboard.accent,
        provider: dashboard.provider,
      },
      create: {
        id: dashboard.id,
        name: dashboard.name,
        description: dashboard.description,
        accent: dashboard.accent,
        provider: dashboard.provider,
      },
    });

    for (const tile of dashboard.tiles) {
      await prisma.tile.upsert({
        where: { id: tile.id },
        update: {
          title: tile.title,
          type: tile.type,
          config: toJson(tile.config),
          layout: toJson(tile.layout),
        },
        create: {
          id: tile.id,
          dashboardId: dashboard.id,
          title: tile.title,
          type: tile.type,
          config: toJson(tile.config),
          layout: toJson(tile.layout),
        },
      });
    }
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
