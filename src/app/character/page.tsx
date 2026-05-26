"use client";

import { CharacterPicker } from "@/components/character/character-picker";
import { RouteGuard } from "@/components/auth/route-guard";
import { AppShell } from "@/components/layout/app-shell";
import { APP_SUBTITLE } from "@/lib/constants";

export default function CharacterPage() {
  return (
    <RouteGuard requireAuth>
      <AppShell subtitle={APP_SUBTITLE}>
        <CharacterPicker />
      </AppShell>
    </RouteGuard>
  );
}
