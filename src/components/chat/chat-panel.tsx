"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { ChatInput } from "@/components/chat/chat-input";
import { MessageBubble } from "@/components/chat/message-bubble";
import { TypingIndicator } from "@/components/chat/typing-indicator";
import { ChatHeaderActions } from "@/components/chat/chat-header-actions";
import { AppShell } from "@/components/layout/app-shell";
import { CHARACTERS } from "@/lib/constants";
import { useAppStore } from "@/store/use-app-store";

export function ChatPanel() {
  const router = useRouter();
  const messages = useAppStore((s) => s.messages);
  const selectedCharacter = useAppStore((s) => s.selectedCharacter);
  const addMessage = useAppStore((s) => s.addMessage);
  const setTyping = useAppStore((s) => s.setTyping);
  const clearChat = useAppStore((s) => s.clearChat);
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    setTyping(false);
  }, [setTyping]);

  const scrollRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  const character = CHARACTERS.find((c) => c.id === selectedCharacter);

  const scrollToBottom = useCallback((behavior: ScrollBehavior = "smooth") => {
    bottomRef.current?.scrollIntoView({ behavior, block: "end" });
  }, []);

  useEffect(() => {
    scrollToBottom(messages.length <= 1 ? "auto" : "smooth");
  }, [messages, isSending, scrollToBottom]);

  async function handleSend(text: string) {
    if (!selectedCharacter || isSending) return;

    const userMessage = { role: "user" as const, content: text };
    addMessage(userMessage);
    setIsSending(true);
    setTyping(true);

    const history = [...messages, userMessage]
      .slice(-10)
      .map((m) => ({
        role: m.role,
        content: m.content,
      }));

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          characterId: selectedCharacter,
          message: text,
          history,
        }),
      });

      if (!res.ok) throw new Error("Chat API failed");

      const data = (await res.json()) as { reply: string };
      addMessage({ role: "assistant", content: data.reply });
    } catch {
      addMessage({
        role: "assistant",
        content: "ขออภัย ระบบขัดข้องชั่วคราว กรุณาลองใหม่อีกครั้ง",
      });
    } finally {
      setIsSending(false);
      setTyping(false);
    }
  }

  if (!selectedCharacter || !character) {
    return null;
  }

  return (
    <AppShell
      title={`แชทกับ ${character.name}`}
      subtitle={character.title}
      headerAction={
        <ChatHeaderActions
          onSwitch={() => router.push("/character")}
          onClear={clearChat}
        />
      }
      className="h-dvh max-h-dvh"
    >
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto overscroll-contain space-y-3 bg-[#eef1f6] px-4 py-5 scrollbar-thin"
      >
        {messages.map((msg) => (
          <MessageBubble
            key={msg.id}
            message={msg}
            characterId={selectedCharacter}
            assistantName={msg.role === "assistant" ? character.name : undefined}
          />
        ))}
        <AnimatePresence>
          {isSending && (
            <TypingIndicator
              name={character.name}
              characterId={selectedCharacter}
            />
          )}
        </AnimatePresence>
        <div ref={bottomRef} className="h-1" aria-hidden />
      </div>

      <ChatInput onSend={handleSend} isSending={isSending} />
    </AppShell>
  );
}
