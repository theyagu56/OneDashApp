import { z } from "zod";
import { tileTypes } from "@/types/tile";

export const tileIntentSchema = z.object({
  intentType: z.enum([
    "create_tile",
    "update_tile",
    "delete_tile",
    "duplicate_tile",
    "rearrange_tile",
    "explain_tile",
  ]),
  targetTileId: z.string().optional(),
  tileType: z.enum(tileTypes).optional(),
  title: z.string().optional(),
  config: z.record(z.string(), z.unknown()).optional(),
  layout: z
    .object({
      x: z.number().optional(),
      y: z.number().optional(),
      w: z.number().optional(),
      h: z.number().optional(),
    })
    .optional(),
  explanation: z.string().optional(),
});
