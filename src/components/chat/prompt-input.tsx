"use client";

import { useState } from "react";
import { SendHorizonal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export function PromptInput({
  onSubmit,
  loading,
}: {
  onSubmit: (prompt: string) => Promise<void>;
  loading?: boolean;
}) {
  const [value, setValue] = useState("");

  return (
    <form
      className="space-y-3"
      onSubmit={async (event) => {
        event.preventDefault();
        if (!value.trim()) return;
        await onSubmit(value);
        setValue("");
      }}
    >
      <Textarea
        placeholder="Describe the tile you want to create or update..."
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
      <div className="flex justify-end">
        <Button type="submit" disabled={loading}>
          <SendHorizonal className="size-4" />
          Send to AI
        </Button>
      </div>
    </form>
  );
}
