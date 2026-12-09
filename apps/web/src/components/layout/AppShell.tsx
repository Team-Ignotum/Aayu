import type { ReactNode } from "react";

import { AppHeader } from "@/components/layout/AppHeader";
import { AppSideBar } from "@/components/layout/AppSideBar";

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="flex min-h-dvh bg-background">
      <AppSideBar />
      <main className="min-w-0 flex-1">
        <AppHeader />
        {children}
      </main>
    </div>
  );
}