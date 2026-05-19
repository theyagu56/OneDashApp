import type { AIProviderId } from "@/types/ai";
import type { DashboardTile } from "@/types/tile";
import { tileIntentSchema } from "@/lib/ai/schemas/tile-intent.schema";
import { generateMockIntent } from "@/lib/ai/providers/mock-provider";
import { generateOpenAIIntent } from "@/lib/ai/providers/openai-provider";
import { generateGeminiIntent } from "@/lib/ai/providers/gemini-provider";

export async function generateTileIntent({
  prompt,
  provider,
  selectedTile,
}: {
  prompt: string;
  provider: AIProviderId;
  selectedTile?: DashboardTile;
}) {
  const intent =
    provider === "openai"
      ? await generateOpenAIIntent(prompt, selectedTile)
      : provider === "gemini"
        ? await generateGeminiIntent(prompt, selectedTile)
        : await generateMockIntent(prompt, selectedTile);

  return tileIntentSchema.parse(intent);
}
