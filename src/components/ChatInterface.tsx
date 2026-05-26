"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { getPersona } from "@/lib/character-personas";

type PersonaId = "nan" | "thanwa";

const USER_BUBBLE: Record<PersonaId, string> = {
  nan: "bg-gradient-to-br from-pink-500 to-rose-500",
  thanwa: "bg-gradient-to-br from-blue-500 to-cyan-500",
};

const DOT_GRADIENT: Record<PersonaId, string> = {
  nan: "bg-gradient-to-r from-pink-500 to-rose-500",
  thanwa: "bg-gradient-to-r from-blue-500 to-cyan-500",
};

const HEADER_DOT: Record<PersonaId, string> = {
  nan: "bg-gradient-to-r from-pink-500 to-rose-500",
  thanwa: "bg-gradient-to-r from-blue-500 to-cyan-500",
};

interface ChatMessage {
  role: "user" | "assistant";
  text: string;
}

const bubbleVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.28, ease: "easeOut" as const },
  },
};

function TypingBubble({
  name,
  characterId,
}: {
  name: string;
  characterId: PersonaId;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 6 }}
      className="flex justify-start"
    >
      <div className="max-w-[85%] rounded-2xl rounded-bl-md border border-slate-200/80 bg-white px-4 py-3 shadow-md shadow-slate-200/50">
        <p className="mb-2 text-xs font-semibold text-slate-500">{name}</p>
        <div className="flex items-center gap-1.5">
          {[0, 120, 240].map((delay) => (
            <span
              key={delay}
              className={`inline-block h-2 w-2 animate-bounce rounded-full ${DOT_GRADIENT[characterId]}`}
              style={{ animationDelay: `${delay}ms` }}
            />
          ))}
          <span className="ml-2 text-xs text-slate-400">กำลังพิมพ์...</span>
        </div>
      </div>
    </motion.div>
  );
}

export default function ChatInterface({
  personaId = "nan",
}: {
  personaId?: PersonaId;
}) {
  const currentId = personaId || "nan";
  const persona = getPersona(currentId);

  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", text: persona.greeting },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSendMessage = async () => {
    if (!input.trim() || isTyping) return;

    const userMsg: ChatMessage = { role: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    const currentInput = input;
    setInput("");
    setIsTyping(true);

    try {
      const history = [...messages, userMsg].slice(-10).map((m) => ({
        role: m.role,
        content: m.text,
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: currentInput,
          characterId: currentId,
          history,
        }),
      });

      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: data.reply || data.error || "ขออภัยค่ะ/ครับ ลองใหม่อีกครั้งนะ~",
        },
      ]);
    } catch (error) {
      console.error("Error:", error);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text:
            currentId === "nan"
              ? "อุ๊ย เว้ย ระบบพี่มีปัญหานิดหน่อย ลองใหม่อีกทีนะ~"
              : "ระบบ error ชั่วคราว ลองใหม่ได้ อย่ามัวรอ",
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex h-[min(680px,85dvh)] min-h-0 w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-[#eef1f6] font-sans shadow-2xl shadow-slate-300/40">
      <header className="flex shrink-0 items-center justify-between border-b border-slate-200/80 bg-white/95 px-5 py-4 backdrop-blur-sm">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-slate-800">
            {persona.name}
          </h2>
          <p className="mt-0.5 text-xs font-medium text-slate-500">
            ออนไลน์
          </p>
        </div>
        <div
          className={`h-3 w-3 rounded-full shadow-sm ${HEADER_DOT[currentId]}`}
          aria-hidden
        />
      </header>

      <div className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-5 scrollbar-thin">
        <AnimatePresence initial={false}>
          {messages.map((msg, i) => (
            <motion.div
              key={`${i}-${msg.text.slice(0, 12)}`}
              variants={bubbleVariants}
              initial="hidden"
              animate="visible"
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[88%] px-4 py-3 text-[15px] leading-relaxed shadow-md ${
                  msg.role === "user"
                    ? `rounded-2xl rounded-br-md text-white ${USER_BUBBLE[currentId]}`
                    : "rounded-2xl rounded-bl-md border border-slate-100 bg-white text-slate-800"
                }`}
              >
                {msg.role === "assistant" && (
                  <p className="mb-1 text-xs font-semibold text-slate-500">
                    {persona.name}
                  </p>
                )}
                <p className="whitespace-pre-wrap break-words">{msg.text}</p>
              </div>
            </motion.div>
          ))}
          {isTyping && (
            <TypingBubble name={persona.name} characterId={currentId} />
          )}
        </AnimatePresence>
        <div ref={bottomRef} className="h-1" aria-hidden />
      </div>

      <div className="shrink-0 border-t border-slate-200/80 bg-white/95 p-3 backdrop-blur-sm">
        <div className="relative flex items-center gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
            className="min-h-[48px] w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 pr-14 text-[15px] text-slate-800 transition placeholder:text-slate-400 focus:border-college-secondary focus:bg-white focus:outline-none focus:ring-2 focus:ring-college-secondary/20"
            placeholder={`คุยกับ${persona.name}...`}
          />
          <button
            type="button"
            onClick={handleSendMessage}
            disabled={isTyping || !input.trim()}
            className={`absolute right-2 flex h-10 w-10 items-center justify-center rounded-xl text-white shadow-md transition hover:opacity-90 disabled:opacity-40 ${USER_BUBBLE[currentId]}`}
            aria-label="ส่งข้อความ"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
