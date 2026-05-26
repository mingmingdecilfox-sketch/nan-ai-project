"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { CharacterId } from "@/types";

const DOT_GRADIENT: Record<CharacterId, string> = {
  nan: "bg-gradient-to-r from-pink-500 to-rose-500",
  thanwa: "bg-gradient-to-r from-blue-500 to-cyan-500",
};

interface TypingIndicatorProps {
  name: string;
  characterId?: CharacterId;
}

export function TypingIndicator({
  name,
  characterId = "nan",
}: TypingIndicatorProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 6 }}
      className="flex justify-start"
    >
      <div className="max-w-[88%] rounded-2xl rounded-bl-md border border-slate-100 bg-white px-4 py-3 shadow-md shadow-slate-200/50">
        <p className="mb-2 text-xs font-semibold text-slate-500">{name}</p>
        <div className="flex items-center gap-1.5">
          {[0, 120, 240].map((delay) => (
            <span
              key={delay}
              className={cn("h-2 w-2 animate-bounce rounded-full", DOT_GRADIENT[characterId])}
              style={{ animationDelay: `${delay}ms` }}
            />
          ))}
          <span className="ml-2 text-xs text-slate-400">กำลังพิมพ์...</span>
        </div>
      </div>
    </motion.div>
  );
}
