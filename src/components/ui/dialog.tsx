"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export const AppDialog = Dialog.Root;
export const AppDialogTrigger = Dialog.Trigger;

export function AppDialogContent({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-md" />
      <Dialog.Content
        className={cn(
          "fixed left-1/2 top-1/2 z-50 w-[min(1040px,calc(100vw-32px))] -translate-x-1/2 -translate-y-1/2 rounded-[32px] border border-border bg-panel-strong p-6 shadow-[0_30px_120px_rgba(0,0,0,0.45)] outline-none",
          className,
        )}
      >
        {children}
        <Dialog.Close className="absolute right-4 top-4 rounded-full p-1 text-muted-foreground hover:bg-white/6 hover:text-foreground">
          <X className="size-4" />
        </Dialog.Close>
      </Dialog.Content>
    </Dialog.Portal>
  );
}
