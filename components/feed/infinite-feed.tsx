"use client";

import type { ReactNode } from "react";
import { PostCard } from "@/components/post/post-card";
import { Spinner } from "@/components/ui/spinner";
import { FeedSkeleton } from "@/components/ui/skeleton";
import { CheckIcon } from "@/components/ui/icon";
import type { PaginatedList } from "@/lib/hooks/use-paginated-list";
import type { PostWithAuthor } from "@/lib/types/database";

interface InfiniteFeedProps {
  feed: PaginatedList<PostWithAuthor>;
  currentUserId: string;
  canModerate?: boolean;
  /** Rendered instead of the list when the feed has no posts. */
  empty?: ReactNode;
}

export function InfiniteFeed({ feed, currentUserId, canModerate, empty }: InfiniteFeedProps) {
  const { items: posts, firstLoad, loading, done, sentinelRef } = feed;

  if (firstLoad) return <FeedSkeleton count={4} />;
  if (posts.length === 0 && done && empty) return <>{empty}</>;

  return (
    <div>
      <div className="divide-y divide-border">
        {posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            currentUserId={currentUserId}
            canModerate={canModerate}
          />
        ))}
      </div>

      {!done && (
        <div
          ref={sentinelRef}
          className="flex items-center justify-center py-8 text-subtle"
        >
          {loading && <Spinner />}
        </div>
      )}

      {done && posts.length > 0 && <CaughtUp />}
    </div>
  );
}

/** End-of-feed marker — Mazi's feeds end. */
export function CaughtUp() {
  return (
    <div className="flex items-center gap-3 py-10 text-[13px] text-muted-foreground">
      <span className="h-px flex-1 bg-border" />
      <span className="flex items-center gap-2">
        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-foreground text-background">
          <CheckIcon size={10} strokeWidth={3} />
        </span>
        You&rsquo;re all caught up
      </span>
      <span className="h-px flex-1 bg-border" />
    </div>
  );
}
