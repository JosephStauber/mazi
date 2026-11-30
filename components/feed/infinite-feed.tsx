"use client";

import type { ReactNode } from "react";
import { PostCard } from "@/components/post/post-card";
import { Spinner } from "@/components/ui/spinner";
import { FeedSkeleton } from "@/components/ui/skeleton";
import { CheckIcon } from "@/components/ui/icon";
import { TeacupDrawing } from "@/components/ui/drawings";
import { useClock } from "@/lib/hooks/use-clock";
import type { PaginatedList } from "@/lib/hooks/use-paginated-list";
import type { PostWithAuthor } from "@/lib/types/database";
import { dayKey, formatDayHeading, formatSince, partOfDay, type PartOfDay } from "@/lib/utils/date";

interface InfiniteFeedProps {
  feed: PaginatedList<PostWithAuthor>;
  currentUserId: string;
  canModerate?: boolean;
  /** Rendered instead of the list when the feed has no posts. */
  empty?: ReactNode;
  /**
   * How the end of the feed is marked. "caught-up" is Home's "That's
   * everyone" card; other feeds (a community, a profile) keep the plain line.
   */
  endOfFeed?: "caught-up" | "plain";
}

/** Consecutive posts from the same local day (the feed is newest-first). */
function groupByDay(posts: PostWithAuthor[]) {
  const groups: { key: string; posts: PostWithAuthor[] }[] = [];
  for (const post of posts) {
    const key = dayKey(post.created_at);
    const last = groups[groups.length - 1];
    if (last?.key === key) last.posts.push(post);
    else groups.push({ key, posts: [post] });
  }
  return groups;
}

export function InfiniteFeed({
  feed,
  currentUserId,
  canModerate,
  empty,
  endOfFeed = "plain",
}: InfiniteFeedProps) {
  const { items: posts, firstLoad, loading, done, sentinelRef } = feed;
  const now = useClock() ?? undefined;

  if (firstLoad) return <FeedSkeleton count={4} />;
  if (posts.length === 0 && done && empty) return <>{empty}</>;

  return (
    <div>
      {groupByDay(posts).map((group) => {
        const heading = formatDayHeading(group.posts[0].created_at, now);
        return (
          <section key={group.key} aria-label={heading.label}>
            <h2 className="moment flex items-baseline gap-2.5 pb-0.5 pt-6 text-[15px] text-foreground">
              {heading.label}
              {heading.detail && (
                <span className="font-sans text-xs font-normal tracking-normal text-subtle [font-variation-settings:normal]">
                  {heading.detail}
                </span>
              )}
              <span aria-hidden className="h-px flex-1 self-center bg-border" />
            </h2>
            <div className="divide-y divide-border">
              {group.posts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  currentUserId={currentUserId}
                  canModerate={canModerate}
                  timeStyle="clock"
                />
              ))}
            </div>
          </section>
        );
      })}

      {!done && (
        <div
          ref={sentinelRef}
          className="flex items-center justify-center py-8 text-subtle"
        >
          {loading && <Spinner />}
        </div>
      )}

      {done &&
        posts.length > 0 &&
        (endOfFeed === "caught-up" ? (
          <ThatsEveryone
            count={posts.length}
            oldest={posts[posts.length - 1].created_at}
            now={now}
          />
        ) : (
          <CaughtUp />
        ))}
    </div>
  );
}

const SIGN_OFF: Record<PartOfDay, string> = {
  morning: "Have a good day.",
  afternoon: "Enjoy the rest of your afternoon.",
  evening: "Go enjoy your evening.",
  night: "Get some sleep.",
};

/**
 * The end of Home. Mazi's feed ends, and this says so: how much you just
 * caught up on, then a nudge to go do something else.
 */
function ThatsEveryone({ count, oldest, now }: { count: number; oldest: string; now?: Date }) {
  const since = formatSince(oldest, now);
  const seen =
    count === 1
      ? `You've seen the one post ${since === "today" ? "from today" : since}.`
      : `You've seen all ${count} posts ${since === "today" ? "from today" : since}.`;
  return (
    <div className="my-8 flex flex-col items-center rounded-[var(--radius-xl)] border border-border bg-surface px-6 pb-6 pt-5 text-center">
      <TeacupDrawing className="h-[66px] w-[92px]" />
      <p className="moment mt-1.5 text-[19px] text-foreground">That&rsquo;s everyone.</p>
      <p className="mt-1 max-w-[19rem] text-[13.5px] leading-relaxed text-muted-foreground">
        {seen} {now ? SIGN_OFF[partOfDay(now)] : null}
      </p>
    </div>
  );
}

/** End-of-feed marker for community and profile feeds. */
export function CaughtUp() {
  return (
    <div className="flex items-center gap-3 py-10 text-[13px] text-muted-foreground">
      <span className="h-px flex-1 bg-border" />
      <span className="flex items-center gap-2">
        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-foreground text-background">
          <CheckIcon size={10} strokeWidth={3} />
        </span>
        That&rsquo;s everything
      </span>
      <span className="h-px flex-1 bg-border" />
    </div>
  );
}
