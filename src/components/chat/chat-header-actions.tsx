"use client";

import { useState } from "react";
import { RotateCcw, Share2, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ChatHeaderActionsProps {
  onSwitch: () => void;
  onClear: () => void;
}

export function ChatHeaderActions({ onSwitch, onClear }: ChatHeaderActionsProps) {
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable — fail silently
    }
  }

  return (
    <div className="relative flex shrink-0 items-center gap-0.5">
      {copied && (
        <span
          role="status"
          className="absolute -bottom-9 right-0 z-30 whitespace-nowrap rounded-lg bg-slate-800 px-2.5 py-1 text-xs font-medium text-white shadow-lg"
        >
          Copied!
        </span>
      )}
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className="h-9 w-9 p-0"
        onClick={onSwitch}
        aria-label="เปลี่ยนตัวละคร"
        title="เปลี่ยนตัวละคร"
      >
        <RotateCcw className="h-4 w-4" />
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className="h-9 w-9 p-0"
        onClick={onClear}
        aria-label="ล้างแชท"
        title="ล้างแชท"
      >
        <Trash2 className="h-4 w-4" />
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className="h-9 w-9 p-0"
        onClick={handleShare}
        aria-label="แชร์ลิงก์"
        title="แชร์ลิงก์"
      >
        <Share2 className="h-4 w-4" />
      </Button>
    </div>
  );
}
