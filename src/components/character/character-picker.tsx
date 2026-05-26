"use client";

import { useRouter } from "next/navigation";
import { CharacterCard } from "@/components/character/character-card";
import { Button } from "@/components/ui/button";
import { CHARACTERS } from "@/lib/constants";
import { useAppStore } from "@/store/use-app-store";
import type { CharacterId } from "@/types";

export function CharacterPicker() {
  const router = useRouter();
  const session = useAppStore((s) => s.session);
  const selectedCharacter = useAppStore((s) => s.selectedCharacter);
  const selectCharacter = useAppStore((s) => s.selectCharacter);
  const logout = useAppStore((s) => s.logout);

  function handleSelect(id: CharacterId) {
    selectCharacter(id);
  }

  function handleContinue() {
    if (!selectedCharacter) return;
    router.push("/chat");
  }

  function handleLogout() {
    logout();
    router.replace("/auth");
  }

  return (
    <div className="animate-slide-up flex flex-1 flex-col px-4 py-6">
      <p className="mb-1 text-center text-sm text-college-muted">
        สวัสดี, {session?.displayName ?? "นักเรียน"} 👋
      </p>
      <h2 className="mb-6 text-center text-xl font-bold text-college-primary">
        เลือกผู้ช่วยของคุณ
      </h2>

      <div className="flex flex-col gap-4">
        {CHARACTERS.map((character) => (
          <CharacterCard
            key={character.id}
            character={character}
            selected={selectedCharacter === character.id}
            onSelect={() => handleSelect(character.id)}
          />
        ))}
      </div>

      <div className="mt-8 flex flex-col gap-3">
        <Button
          className="w-full"
          size="lg"
          disabled={!selectedCharacter}
          onClick={handleContinue}
        >
          เริ่มแชท
        </Button>
        <Button variant="ghost" size="sm" onClick={handleLogout}>
          ออกจากระบบ
        </Button>
      </div>
    </div>
  );
}
