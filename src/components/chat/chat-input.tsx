"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

interface ChatInputProps {
  onSend: (text: string) => void;
  isSending?: boolean;
}

export function ChatInput({ onSend, isSending = false }: ChatInputProps) {
  const [text, setText] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed || isSending) return;
    onSend(trimmed);
    setText("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex gap-2 border-t border-slate-200/80 bg-white/95 p-3 backdrop-blur-sm safe-bottom"
    >
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="พิมพ์ข้อความ..."
        className="min-h-[48px] flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-[15px] text-slate-800 placeholder:text-slate-400 focus:border-college-secondary focus:bg-white focus:outline-none focus:ring-2 focus:ring-college-secondary/20"
        maxLength={500}
      />
      <Button type="submit" disabled={isSending || !text.trim()} size="md">
        ส่ง
      </Button>
    </form>
  );
}
