import { generateMockIntent } from "@/lib/ai/providers/mock-provider";
import type { DashboardTile } from "@/types/tile";

export async function generateOpenAIIntent(prompt: string, selectedTile?: DashboardTile) {
  if (!process.env.OPENAI_API_KEY) {
    return generateMockIntent(prompt, selectedTile);
  }

  return generateMockIntent(prompt, selectedTile);
}
