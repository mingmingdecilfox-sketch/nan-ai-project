"use client";

import { RouteGuard } from "@/components/auth/route-guard";
import { ChatPanel } from "@/components/chat/chat-panel";

export default function ChatPage() {
  return (
    <RouteGuard requireAuth requireCharacter>
      <ChatPanel />
    </RouteGuard>
  );
}
