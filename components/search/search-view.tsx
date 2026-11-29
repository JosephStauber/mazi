"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Avatar } from "@/components/ui/avatar";
import { Tabs } from "@/components/ui/tabs";
import { RowSkeleton } from "@/components/ui/skeleton";
import { fieldClassName } from "@/components/ui/input";
import { LockIcon } from "@/components/ui/icon";
import { cn } from "@/lib/utils/cn";
import { EmptyState } from "@/components/ui/empty-state";
import { SearchIcon, CloseIcon } from "@/components/ui/icon";
import { CommunityAvatar } from "@/components/community/community-avatar";

type Tab = "all" | "people" | "communities";

export function SearchView() {
  const [query, setQuery] = useState("");
  const [term, setTerm] = useState("");
  const [tab, setTab] = useState<Tab>("all");
  const inputRef = useRef<HTMLInputElement>(null);

  // Debounce keystrokes into the search term (state is set in the timer, not
  // synchronously in the effect body).
  useEffect(() => {
    const t = setTimeout(() => setTerm(query.trim()), 250);
    return () => clearTimeout(t);
  }, [query]);

  const active = term.length >= 2;
  const results = useQuery(api.search.all, active ? { q: term } : "skip");
  const users = results?.users ?? [];
  const communities = results?.communities ?? [];
  const loading = active && results === undefined;
  const searched = active && results !== undefined;

  const showPeople = tab === "all" || tab === "people";
  const showCommunities = tab === "all" || tab === "communities";
  const noResults = searched && users.length === 0 && communities.length === 0;

  return (
    <div>
      <div className="relative">
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-subtle">
          <SearchIcon size={17} />
        </span>
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search people and communities"
          aria-label="Search people and communities"
          autoFocus
          className={cn(
            fieldClassName,
            "h-10 bg-surface-2 pl-9 pr-10 [&::-webkit-search-cancel-button]:hidden"
          )}
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              inputRef.current?.focus();
            }}
            aria-label="Clear search"
            className="absolute right-2 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-border hover:text-foreground"
          >
            <CloseIcon size={13} strokeWidth={2.25} />
          </button>
        )}
      </div>

      {searched && (
        <div className="mt-3">
          <Tabs
            activeValue={tab}
            onChange={(v) => setTab(v as Tab)}
            items={[
              { label: "All", value: "all" },
              { label: "People", value: "people", count: users.length },
              {
                label: "Communities",
                value: "communities",
                count: communities.length,
              },
            ]}
          />
        </div>
      )}

      {loading && !searched && (
        <div className="pt-2">
          <RowSkeleton count={4} />
        </div>
      )}

      {noResults && (
        <EmptyState
          icon={<SearchIcon />}
          title="No results"
          description={`Nothing matched “${query.trim()}”. Check the spelling or try a shorter search.`}
        />
      )}

      {!searched && !loading && (
        <EmptyState
          icon={<SearchIcon />}
          title="Find people and communities"
          description="Search by username or community name. Type at least two characters."
        />
      )}

      {searched && !noResults && (
        <ul className="divide-y divide-border">
          {showPeople &&
            users.map((user) => (
              <li key={user.id}>
                <Link
                  href={`/profile/${user.username}`}
                  className="-mx-2 flex items-center gap-3 rounded-[var(--radius-md)] px-2 py-3 transition-colors hover:bg-muted/60"
                >
                  <Avatar src={user.avatar_url} alt={user.username} size="md" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-foreground">
                      {user.username}
                    </p>
                    <p className="truncate text-[13px] text-muted-foreground">
                      {user.bio || `@${user.username}`}
                    </p>
                  </div>
                </Link>
              </li>
            ))}

          {showCommunities &&
            communities.map((community) => (
              <li key={community.id}>
                <Link
                  href={`/communities/${community.slug}`}
                  className="-mx-2 flex items-center gap-3 rounded-[var(--radius-md)] px-2 py-3 transition-colors hover:bg-muted/60"
                >
                  <CommunityAvatar name={community.name} />
                  <div className="min-w-0 flex-1">
                    <p className="flex items-center gap-1.5 truncate text-sm font-semibold text-foreground">
                      {community.name}
                      {community.privacy_type === "invite_only" && (
                        <LockIcon size={12} className="shrink-0 text-subtle" aria-label="Invite only" />
                      )}
                    </p>
                    <p className="truncate text-[13px] text-muted-foreground">
                      {community.description || "Community"}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
        </ul>
      )}
    </div>
  );
}
