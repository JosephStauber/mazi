"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Avatar } from "@/components/ui/avatar";
import { isNavActive } from "@/components/nav/nav-utils";
import {
  HomeIcon,
  SearchIcon,
  CommunitiesIcon,
  PlusIcon,
} from "@/components/ui/icon";
import { cn } from "@/lib/utils/cn";

interface MobileNavProps {
  username: string;
  avatarUrl: string | null;
}

/** Bottom tab bar (mobile). Notifications live in each page's header bell. */
export function MobileNav({ username, avatarUrl }: MobileNavProps) {
  const pathname = usePathname();
  const profileHref = `/profile/${username}`;
  const profileActive = isNavActive(pathname, profileHref);

  return (
    <nav
      aria-label="Primary"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background/90 backdrop-blur-xl backdrop-saturate-150 md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="mx-auto flex h-14 max-w-md items-center justify-around px-2">
        <Item href="/home" label="Home" active={isNavActive(pathname, "/home")}>
          {(a) => <HomeIcon filled={a} size={23} />}
        </Item>
        <Item href="/search" label="Search" active={isNavActive(pathname, "/search")}>
          {(a) => <SearchIcon filled={a} size={23} />}
        </Item>

        <Link
          href="/compose"
          aria-label="New post"
          className="flex h-9 w-12 items-center justify-center rounded-full bg-foreground text-background transition-transform duration-150 active:scale-95"
        >
          <PlusIcon size={20} strokeWidth={2.25} />
        </Link>

        <Item
          href="/communities"
          label="Communities"
          active={isNavActive(pathname, "/communities")}
        >
          {(a) => <CommunitiesIcon filled={a} size={23} />}
        </Item>

        <Link
          href={profileHref}
          aria-label="Your profile"
          aria-current={profileActive ? "page" : undefined}
          className="flex h-11 w-11 items-center justify-center touch-manipulation"
        >
          <Avatar
            src={avatarUrl}
            alt={username}
            size="xs"
            className={cn(
              "h-[26px] w-[26px] ring-offset-2 ring-offset-background transition-shadow",
              profileActive ? "ring-[1.5px] ring-foreground" : "ring-0"
            )}
          />
        </Link>
      </div>
    </nav>
  );
}

function Item({
  href,
  label,
  active,
  children,
}: {
  href: string;
  label: string;
  active: boolean;
  children: (active: boolean) => React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex h-11 w-11 items-center justify-center touch-manipulation transition-colors duration-150",
        active ? "text-foreground" : "text-subtle"
      )}
    >
      {children(active)}
    </Link>
  );
}
