"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { LoginForm } from "@/components/auth/login-form";
import { AppShell } from "@/components/layout/app-shell";
import { useAppStore } from "@/store/use-app-store";

export default function AuthPage() {
  const router = useRouter();
  const session = useAppStore((s) => s.session);

  useEffect(() => {
    if (session?.isAuthenticated) {
      router.replace("/character");
    }
  }, [session, router]);

  if (session?.isAuthenticated) {
    return null;
  }

  return (
    <AppShell>
      <LoginForm />
    </AppShell>
  );
}
