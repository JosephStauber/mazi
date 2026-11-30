"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronsUpDown, Monitor, Moon, Sun, User } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { CountBadge } from "@/components/ui/badge";
import { Logomark, Wordmark } from "@/components/ui/logo";
import { Tooltip } from "@/components/ui/tooltip";
import { buttonClassName } from "@/components/ui/button";
import { useTheme, type Theme } from "@/components/ui/theme";
import { useToast } from "@/components/ui/toast";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuLabel,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
} from "@/components/ui/dropdown-menu";
import { isNavActive } from "@/components/nav/nav-utils";
import {
  HomeIcon,
  SearchIcon,
  CommunitiesIcon,
  BellIcon,
  SettingsIcon,
  LogOutIcon,
  PlusIcon,
} from "@/components/ui/icon";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils/cn";
import type { Profile } from "@/lib/types/database";

interface DesktopNavProps {
  user: Profile;
  unreadCount: number;
}

export function DesktopNav({ user, unreadCount }: DesktopNavProps) {
  const pathname = usePathname();
  const profileHref = `/profile/${user.username}`;

  const items: {
    href: string;
    label: string;
    icon: (active: boolean) => ReactNode;
    badge?: number;
  }[] = [
    { href: "/home", label: "Home", icon: (a) => <HomeIcon filled={a} size={20} /> },
    { href: "/search", label: "Search", icon: (a) => <SearchIcon filled={a} size={20} /> },
    {
      href: "/communities",
      label: "Communities",
      icon: (a) => <CommunitiesIcon filled={a} size={20} />,
    },
    {
      href: "/notifications",
      label: "Notifications",
      icon: (a) => <BellIcon filled={a} size={20} />,
      badge: unreadCount,
    },
    {
      href: profileHref,
      label: "Profile",
      icon: (a) => <User size={20} strokeWidth={a ? 2.25 : 1.75} aria-hidden />,
    },
  ];

  return (
    <aside className="sticky top-0 z-50 hidden h-dvh w-[72px] shrink-0 flex-col px-3 py-4 md:flex xl:w-[244px] xl:px-4">
      <Link
        href="/home"
        aria-label="Mazi home"
        className="mb-6 flex h-10 items-center justify-center rounded-[var(--radius-md)] xl:justify-start xl:px-2.5"
      >
        <Logomark size={28} className="xl:hidden" />
        <Wordmark className="hidden xl:inline-block" />
      </Link>

      <nav aria-label="Primary" className="flex flex-col gap-0.5">
        {items.map((item) => {
          const active = isNavActive(pathname, item.href);
          return (
            <NavLink
              key={item.href}
              href={item.href}
              active={active}
              label={item.label}
              badge={item.badge}
            >
              {item.icon(active)}
            </NavLink>
          );
        })}
      </nav>

      <Tooltip content="New post" side="right" className="xl:hidden">
        <Link
          href="/compose"
          aria-label="New post"
          className={buttonClassName({
            size: "lg",
            className: "mx-auto mt-5 w-11 px-0 xl:mx-0 xl:w-full xl:px-5",
          })}
        >
          <PlusIcon size={18} strokeWidth={2.25} />
          <span className="hidden xl:inline">New post</span>
        </Link>
      </Tooltip>

      <div className="flex-1" />

      <AccountMenu user={user} />
    </aside>
  );
}

function NavLink({
  href,
  active,
  label,
  badge,
  children,
}: {
  href: string;
  active: boolean;
  label: string;
  badge?: number;
  children: ReactNode;
}) {
  return (
    <Tooltip content={label} side="right" className="xl:hidden">
      <Link
        href={href}
        aria-label={label}
        aria-current={active ? "page" : undefined}
        className={cn(
          "group relative flex h-11 items-center justify-center gap-3 rounded-[var(--radius-md)] text-[15px] transition-colors duration-150 xl:justify-start xl:px-2.5",
          active
            ? "font-semibold text-foreground"
            : "text-muted-foreground hover:bg-muted hover:text-foreground"
        )}
      >
        <span className="relative flex h-6 w-6 shrink-0 items-center justify-center">
          {children}
          {badge != null && badge > 0 && (
            <CountBadge count={badge} className="absolute -right-2 -top-1.5" />
          )}
        </span>
        <span className="hidden xl:inline">{label}</span>
      </Link>
    </Tooltip>
  );
}

const themeIcon: Record<Theme, ReactNode> = {
  light: <Sun size={16} aria-hidden />,
  dark: <Moon size={16} aria-hidden />,
  system: <Monitor size={16} aria-hidden />,
};

/** Avatar + username → profile, settings, theme, log out. */
function AccountMenu({ user }: { user: Profile }) {
  const { theme, setTheme } = useTheme();
  const { toast } = useToast();
  return (
    <Menu>
      <MenuTrigger asChild>
        <button
          type="button"
          aria-label="Account menu"
          className="flex h-12 w-full items-center justify-center gap-2.5 rounded-[var(--radius-md)] text-left transition-colors hover:bg-muted data-[state=open]:bg-muted xl:justify-start xl:px-2"
        >
          <Avatar src={user.avatar_url} alt={user.username} size="sm" className="h-8 w-8" />
          <span className="hidden min-w-0 flex-1 xl:block">
            <span className="block truncate text-sm font-medium text-foreground">
              {user.username}
            </span>
            <span className="block truncate text-xs text-muted-foreground">@{user.username}</span>
          </span>
          <ChevronsUpDown size={15} className="hidden shrink-0 text-subtle xl:block" aria-hidden />
        </button>
      </MenuTrigger>
      <MenuContent align="start" className="w-56">
        <MenuLabel>@{user.username}</MenuLabel>
        <MenuItem asChild>
          <Link href={`/profile/${user.username}`}>
            <User size={16} aria-hidden />
            <span className="flex-1">Your profile</span>
          </Link>
        </MenuItem>
        <MenuItem asChild>
          <Link href="/settings">
            <SettingsIcon size={16} />
            <span className="flex-1">Settings</span>
          </Link>
        </MenuItem>
        <MenuSub>
          <MenuSubTrigger icon={themeIcon[theme]}>Appearance</MenuSubTrigger>
          <MenuSubContent>
            <MenuRadioGroup value={theme} onValueChange={(v) => setTheme(v as Theme)}>
              <MenuRadioItem value="light" icon={themeIcon.light}>Light</MenuRadioItem>
              <MenuRadioItem value="dark" icon={themeIcon.dark}>Dark</MenuRadioItem>
              <MenuRadioItem value="system" icon={themeIcon.system}>System</MenuRadioItem>
            </MenuRadioGroup>
          </MenuSubContent>
        </MenuSub>
        <MenuSeparator />
        <MenuItem
          icon={<LogOutIcon size={16} />}
          onSelect={async () => {
            try {
              await authClient.signOut();
              window.location.href = "/login";
            } catch {
              toast("Couldn't log out — try again", "error");
            }
          }}
        >
          Log out
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}
