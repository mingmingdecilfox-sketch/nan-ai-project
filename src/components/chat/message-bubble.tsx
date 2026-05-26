"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { CharacterId, ChatMessage } from "@/types";

const USER_BUBBLE: Record<CharacterId, string> = {
  nan: "bg-gradient-to-br from-pink-500 to-rose-500",
  thanwa: "bg-gradient-to-br from-blue-500 to-cyan-500",
};

interface MessageBubbleProps {
  message: ChatMessage;
  assistantName?: string;
  characterId?: CharacterId;
}

export function MessageBubble({
  message,
  assistantName,
  characterId = "nan",
}: MessageBubbleProps) {
  const isUser = message.role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className={cn("flex w-full", isUser ? "justify-end" : "justify-start")}
    >
      <div
        className={cn(
          "max-w-[88%] px-4 py-3 text-[15px] leading-relaxed shadow-md",
          isUser
            ? cn(
                "rounded-2xl rounded-br-md text-white",
                USER_BUBBLE[characterId]
              )
            : "rounded-2xl rounded-bl-md border border-slate-100 bg-white text-slate-800 shadow-slate-200/50"
        )}
      >
        {!isUser && assistantName && (
          <p className="mb-1 text-xs font-semibold text-slate-500">
            {assistantName}
          </p>
        )}
        <p className="whitespace-pre-wrap break-words">{message.content}</p>
        <time
          className={cn(
            "mt-1.5 block text-[10px] opacity-60",
            isUser ? "text-right text-white/80" : "text-left text-slate-400"
          )}
        >
          {new Date(message.timestamp).toLocaleTimeString("th-TH", {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </time>
      </div>
    </motion.div>
  );
}
