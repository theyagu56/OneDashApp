"use client";

import { v4 as uuid } from "uuid";
import { ScrollArea } from "@/components/ui/scroll-area";
import { PromptInput } from "@/components/chat/prompt-input";
import { ChatMessage } from "@/components/chat/chat-message";
import { useChatStore } from "@/store/chat-store";
import type { DashboardTile } from "@/types/tile";
import type { AIProviderId, TileIntent } from "@/types/ai";

export function AIChatPanel({
  dashboardId,
  provider,
  selectedTile,
  tiles,
  onIntent,
}: {
  dashboardId: string;
  provider: AIProviderId;
  selectedTile?: DashboardTile;
  tiles: DashboardTile[];
  onIntent: (intent: TileIntent) => Promise<void>;
}) {
  const messages = useChatStore((state) => state.messages);
  const addMessage = useChatStore((state) => state.addMessage);

  return (
    <div className="glass-panel flex h-full flex-col rounded-[30px] p-4">
      <div className="mb-4">
        <p className="text-[11px] uppercase tracking-[0.24em] text-muted">AI Chat</p>
        <h3 className="mt-2 text-xl font-semibold">Natural-language tile control</h3>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Selected provider: {provider.toUpperCase()} {selectedTile ? `• editing ${selectedTile.title}` : "• create mode"}
        </p>
      </div>
      <ScrollArea className="mb-4 h-[320px] rounded-[24px] border border-white/8 bg-white/4 p-3">
        <div className="space-y-3">
          {messages.length ? (
            messages.map((message) => <ChatMessage key={message.id} message={message} />)
          ) : (
            <div className="rounded-[20px] border border-dashed border-white/10 p-4 text-sm leading-6 text-muted-foreground">
              Try: “Show the current weather in Plano in a standard tile, animate it, and refresh every 5 minutes.”
            </div>
          )}
        </div>
      </ScrollArea>
      <PromptInput
        onSubmit={async (prompt) => {
          addMessage({ id: uuid(), role: "user", content: prompt, createdAt: new Date().toISOString() });
          const response = await fetch("/api/ai", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              prompt,
              provider,
              dashboardId,
              selectedTile,
              tiles,
            }),
          });
          const result = await response.json();
          const assistantMessage = result.intent?.explanation ?? `Intent: ${result.intent.intentType}`;
          addMessage({
            id: uuid(),
            role: "assistant",
            content: assistantMessage,
            createdAt: new Date().toISOString(),
          });
          await onIntent(result.intent);
        }}
      />
    </div>
  );
}
