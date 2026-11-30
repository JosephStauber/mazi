"use client";

import { Avatar } from "@/components/ui/avatar";
import { useClock } from "@/lib/hooks/use-clock";
import { dayKey, partOfDay, type PartOfDay } from "@/lib/utils/date";
import type { PostWithAuthor, ProfileRef } from "@/lib/types/database";
import { cn } from "@/lib/utils/cn";

const HELLO: Record<PartOfDay, (name: string) => string> = {
  morning: (n) => `Good morning, ${n}`,
  afternoon: (n) => `Good afternoon, ${n}`,
  evening: (n) => `Good evening, ${n}`,
  night: (n) => `Still up, ${n}?`,
};

/** "mom", "mom and dad", "mom, dad and sam", "mom, dad and 3 others". */
function listNames(names: string[]): string {
  if (names.length <= 1) return names[0] ?? "";
  if (names.length === 2) return `${names[0]} and ${names[1]}`;
  if (names.length === 3) return `${names[0]}, ${names[1]} and ${names[2]}`;
  return `${names[0]}, ${names[1]} and ${names.length - 2} others`;
}

interface GreetingProps {
  username: string;
  viewerId: string;
  /** Loaded feed posts, or null while the first page is loading. */
  posts: PostWithAuthor[] | null;
}

/**
 * The top of Home: a hello that follows the clock, and who has posted today.
 * Worked out from the feed already on screen, so nothing new is tracked.
 */
export function Greeting({ username, viewerId, posts }: GreetingProps) {
  const now = useClock();

  let posters: ProfileRef[] = [];
  if (now && posts) {
    const today = dayKey(now.toISOString());
    const seen = new Set<string>();
    for (const p of posts) {
      if (dayKey(p.created_at) !== today) break; // feed is newest-first
      if (p.author.id === viewerId || seen.has(p.author.id)) continue;
      seen.add(p.author.id);
      posters.push(p.author);
    }
  }
  posters = posters.slice(0, 12);

  return (
    <section className="pb-1 pt-6 md:pt-8">
      <h1
        className={cn(
          "moment text-[28px] leading-[1.1] text-foreground",
          !now && "invisible"
        )}
      >
        {now ? HELLO[partOfDay(now)](username) : `Hello, ${username}`}
      </h1>
      <p
        className={cn(
          "mt-2 flex min-h-6 items-center gap-2 text-[13.5px] text-muted-foreground",
          (!now || !posts) && "invisible"
        )}
      >
        {posters.length > 0 ? (
          <>
            <span className="flex shrink-0" aria-hidden>
              {posters.slice(0, 3).map((a, i) => (
                <Avatar
                  key={a.id}
                  src={a.avatar_url}
                  alt={a.username}
                  size="xs"
                  ring
                  className={i > 0 ? "-ml-1.5" : undefined}
                />
              ))}
            </span>
            <span className="min-w-0 truncate">
              {listNames(posters.map((a) => a.username))} posted today
            </span>
          </>
        ) : (
          <span>Nobody&rsquo;s posted yet today.</span>
        )}
      </p>
    </section>
  );
}
