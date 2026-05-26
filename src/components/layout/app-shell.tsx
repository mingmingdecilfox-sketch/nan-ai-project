"use client";

import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface AppShellProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  headerAction?: ReactNode;
  className?: string;
}

export function AppShell({
  children,
  title,
  subtitle,
  headerAction,
  className,
}: AppShellProps) {
  return (
    <div className="min-h-dvh flex flex-col bg-gradient-to-b from-slate-50 via-white to-blue-50/40">
      {(title || headerAction) && (
        <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/90 backdrop-blur-md px-4 py-3 safe-top">
          <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
            <div className="min-w-0 flex-1">
              {title && (
                <h1 className="truncate text-lg font-bold text-college-primary">
                  {title}
                </h1>
              )}
              {subtitle && (
                <p className="truncate text-xs text-college-muted">{subtitle}</p>
              )}
            </div>
            {headerAction}
          </div>
        </header>
      )}
      <main className={cn("mx-auto w-full max-w-lg flex-1 flex flex-col", className)}>
        {children}
      </main>
    </div>
  );
}
