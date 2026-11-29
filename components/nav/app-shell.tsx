"use client";

import { createContext, useContext, useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { DesktopNav } from "@/components/nav/desktop-nav";
import { MobileNav } from "@/components/nav/mobile-nav";
import { ViewerProvider, useViewer } from "@/components/providers/viewer";
import type { Profile } from "@/lib/types/database";

/**
 * Shell-level state pages can read (e.g. PageHeader shows the bell on mobile).
 * Null outside the full app shell (reserved/welcome area), so headers there
 * render without app chrome.
 */
const ShellContext = createContext<{ unreadCount: number } | null>(null);
export const useShell = () => useContext(ShellContext);

function Shell({ children }: { children: ReactNode }) {
  const viewer = useViewer();
  // Live: the badge updates the moment a notification arrives.
  const unreadCount = useQuery(api.notifications.unreadCount) ?? 0;
  // Live: a suspension mid-session moves the user out of the app at once.
  const suspension = useQuery(api.account.mySuspension);
  const router = useRouter();
  useEffect(() => {
    if (suspension) router.replace("/suspended");
  }, [suspension, router]);

  return (
    <ShellContext.Provider value={{ unreadCount }}>
      <div className="min-h-dvh bg-background text-foreground">
        <div className="mx-auto flex min-h-dvh w-full max-w-[1280px]">
          <DesktopNav user={viewer} unreadCount={unreadCount} />
          <main className="mx-auto w-full min-w-0 max-w-[620px] flex-1 px-4 pb-[calc(5rem+env(safe-area-inset-bottom))] sm:px-6 md:border-x md:border-border md:pb-16">
            {children}
          </main>
          {/* Balances the sidebar so the column stays optically centred on wide screens. */}
          <div aria-hidden className="hidden w-[244px] shrink-0 2xl:block" />
        </div>
        <MobileNav username={viewer.username} avatarUrl={viewer.avatar_url} />
      </div>
    </ShellContext.Provider>
  );
}

export function AppShell({
  initialViewer,
  children,
}: {
  initialViewer: Profile;
  children: ReactNode;
}) {
  return (
    <ViewerProvider initialViewer={initialViewer}>
      <Shell>{children}</Shell>
    </ViewerProvider>
  );
}
