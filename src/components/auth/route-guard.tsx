"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAppStore } from "@/store/use-app-store";

interface RouteGuardProps {
  children: React.ReactNode;
  requireAuth?: boolean;
  requireCharacter?: boolean;
}

export function RouteGuard({
  children,
  requireAuth = false,
  requireCharacter = false,
}: RouteGuardProps) {
  const router = useRouter();
  const session = useAppStore((s) => s.session);
  const selectedCharacter = useAppStore((s) => s.selectedCharacter);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;

    if (requireAuth && !session?.isAuthenticated) {
      router.replace("/auth");
      return;
    }

    if (requireCharacter && !selectedCharacter) {
      router.replace("/character");
    }
  }, [hydrated, requireAuth, requireCharacter, session, selectedCharacter, router]);

  if (!hydrated) {
    return (
      <div className="flex min-h-dvh items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-college-secondary/30 border-t-college-secondary" />
      </div>
    );
  }

  if (requireAuth && !session?.isAuthenticated) return null;
  if (requireCharacter && !selectedCharacter) return null;

  return <>{children}</>;
}
