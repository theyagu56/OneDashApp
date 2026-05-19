import { cn } from "@/lib/utils/cn";
import type { ChatEntry } from "@/store/chat-store";

export function ChatMessage({ message }: { message: ChatEntry }) {
  return (
    <div
      className={cn(
        "rounded-[24px] px-4 py-3 text-sm leading-6",
        message.role === "user"
          ? "bg-accent text-slate-950"
          : "border border-white/8 bg-white/5 text-white/82",
      )}
    >
      {message.content}
    </div>
  );
}
