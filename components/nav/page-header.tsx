"use client";

import { ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BackIcon, BellIcon } from "@/components/ui/icon";
import { CountBadge } from "@/components/ui/badge";
import { Logomark } from "@/components/ui/logo";
import { useShell } from "@/components/nav/app-shell";
import { cn } from "@/lib/utils/cn";

interface PageHeaderProps {
  /** Omit when the page supplies its own heading (Home's greeting). */
  title?: ReactNode;
  subtitle?: string;
  back?: boolean;
  action?: ReactNode;
  /** Sticks to the top of the scroll area. */
  sticky?: boolean;
  className?: string;
}

/**
 * The single top bar of every screen. On mobile it doubles as the app header
 * (mark on the left, notifications bell on the right) so there's only ever
 * one sticky bar.
 */
export function PageHeader({
  title,
  subtitle,
  back,
  action,
  sticky = true,
  className,
}: PageHeaderProps) {
  const router = useRouter();
  const pathname = usePathname();
  const shell = useShell();
  const showBell = shell && pathname !== "/notifications";

  return (
    <header
      className={cn(
        "z-30 -mx-4 flex h-14 items-center gap-3 border-b border-border bg-background/85 px-4 backdrop-blur-xl backdrop-saturate-150 sm:-mx-6 sm:px-6",
        sticky && "sticky top-0",
        className
      )}
    >
      {back ? (
        <button
          type="button"
          onClick={() => router.back()}
          aria-label="Go back"
          className="-ml-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted"
        >
          <BackIcon size={20} />
        </button>
      ) : (
        shell && (
          <Link href="/home" aria-label="Mazi home" className="shrink-0 md:hidden">
            <Logomark size={26} />
          </Link>
        )
      )}
      <div className="min-w-0 flex-1">
        {title && (
          <h1 className="truncate text-[17px] font-semibold leading-tight tracking-[-0.015em] text-foreground">
            {title}
          </h1>
        )}
        {subtitle && (
          <p className="truncate text-xs leading-tight text-muted-foreground">{subtitle}</p>
        )}
      </div>
      {action && <div className="flex shrink-0 items-center gap-1">{action}</div>}
      {showBell && (
        <Link
          href="/notifications"
          aria-label={
            shell.unreadCount > 0
              ? `Notifications, ${shell.unreadCount} unread`
              : "Notifications"
          }
          className="relative -mr-1.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted md:hidden"
        >
          <BellIcon size={21} />
          <CountBadge count={shell.unreadCount} className="absolute right-0 top-0" />
        </Link>
      )}
    </header>
  );
}
