"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export const Sheet = Dialog.Root;
export const SheetTrigger = Dialog.Trigger;
export const SheetClose = Dialog.Close;

export function SheetContent({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-40 bg-slate-950/55 backdrop-blur-sm" />
      <Dialog.Content
        className={cn(
          "fixed right-3 top-3 z-50 flex h-[calc(100vh-24px)] w-[420px] flex-col rounded-[32px] border border-border bg-panel-strong p-5 shadow-[0_24px_80px_rgba(0,0,0,0.42)] outline-none",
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
