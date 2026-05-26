import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CharacterId, ChatMessage, UserSession } from "@/types";
import { getGreeting } from "@/lib/chat-service";

interface AppState {
  session: UserSession | null;
  selectedCharacter: CharacterId | null;
  messages: ChatMessage[];
  isTyping: boolean;

  login: (studentId: string, displayName: string) => void;
  logout: () => void;
  selectCharacter: (id: CharacterId) => void;
  addMessage: (message: Omit<ChatMessage, "id" | "timestamp">) => void;
  setTyping: (typing: boolean) => void;
  clearChat: () => void;
  resetForCharacter: (id: CharacterId) => void;
}

function createId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      session: null,
      selectedCharacter: null,
      messages: [],
      isTyping: false,

      login: (studentId, displayName) =>
        set({
          session: {
            studentId: studentId.trim(),
            displayName: displayName.trim() || "นักเรียน",
            isAuthenticated: true,
          },
        }),

      logout: () =>
        set({
          session: null,
          selectedCharacter: null,
          messages: [],
          isTyping: false,
        }),

      selectCharacter: (id) => {
        const { selectedCharacter, messages } = get();
        if (selectedCharacter === id && messages.length > 0) return;
        set({
          selectedCharacter: id,
          messages: [
            {
              id: createId(),
              role: "assistant",
              content: getGreeting(id),
              timestamp: Date.now(),
            },
          ],
        });
      },

      addMessage: (message) =>
        set((state) => ({
          messages: [
            ...state.messages,
            {
              ...message,
              id: createId(),
              timestamp: Date.now(),
            },
          ],
        })),

      setTyping: (isTyping) => set({ isTyping }),

      clearChat: () => {
        const { selectedCharacter } = get();
        if (!selectedCharacter) {
          set({ messages: [] });
          return;
        }
        set({
          messages: [
            {
              id: createId(),
              role: "assistant",
              content: getGreeting(selectedCharacter),
              timestamp: Date.now(),
            },
          ],
        });
      },

      resetForCharacter: (id) =>
        set({
          selectedCharacter: id,
          messages: [
            {
              id: createId(),
              role: "assistant",
              content: getGreeting(id),
              timestamp: Date.now(),
            },
          ],
        }),
    }),
    {
      name: "nan-ai-storage",
      partialize: (state) => ({
        session: state.session,
        selectedCharacter: state.selectedCharacter,
        messages: state.messages,
      }),
    }
  )
);
