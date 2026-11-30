"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Tabs } from "@/components/ui/tabs";
import { EmptyState } from "@/components/ui/empty-state";
import { PostCard } from "@/components/post/post-card";
import { Spinner } from "@/components/ui/spinner";
import { CreateIcon, ImageIcon } from "@/components/ui/icon";
import { FeedSkeleton } from "@/components/ui/skeleton";
import { buttonClassName } from "@/components/ui/button";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";
import { usePaginatedList } from "@/lib/hooks/use-paginated-list";

interface ProfileTabsProps {
  userId: string;
  /** Total post count (all pages), for the header/Posts tab. */
  postsCount: number;
  currentUserId: string;
  isOwnProfile: boolean;
}

export function ProfileTabs({
  userId,
  postsCount,
  currentUserId,
  isOwnProfile,
}: ProfileTabsProps) {
  const [tab, setTab] = useState<"posts" | "media">("posts");
  const {
    items: posts,
    firstLoad,
    loading,
    done,
    sentinelRef,
  } = usePaginatedList(api.posts.byAuthor, { userId: userId as Id<"profiles"> });

  // Media is derived from the posts loaded so far; scrolling the Posts tab loads
  // more and grows it.
  const media = useMemo(() => posts.filter((p) => p.image_url), [posts]);

  return (
    <div>
      <Tabs
        activeValue={tab}
        onChange={(v) => setTab(v as "posts" | "media")}
        items={[
          { label: "Posts", value: "posts", count: postsCount },
          { label: "Media", value: "media", count: media.length },
        ]}
      />

      {firstLoad ? (
        <FeedSkeleton count={3} />
      ) : tab === "posts" ? (
        posts.length === 0 ? (
          <EmptyState
            icon={<CreateIcon />}
            title={isOwnProfile ? "Share your first post" : "No posts yet"}
            description={
              isOwnProfile
                ? "Your posts will show up here."
                : "When they post, you'll see it here."
            }
          >
            {isOwnProfile && (
              <Link href="/compose" className={buttonClassName({ size: "sm" })}>
                Write a post
              </Link>
            )}
          </EmptyState>
        ) : (
          <>
            <div className="divide-y divide-border">
              {posts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  currentUserId={currentUserId}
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
          </>
        )
      ) : (
        <>
          {media.length === 0 && done ? (
            <EmptyState
              icon={<ImageIcon />}
              title="No media yet"
              description="Posts with photos will appear here."
            />
          ) : (
            <div className="grid grid-cols-3 gap-1 pt-4">
              {media.map((post) => (
                <Link
                  key={post.id}
                  href={`/post/${post.id}`}
                  className="group relative aspect-square overflow-hidden rounded-[6px] bg-muted outline outline-1 -outline-offset-1 outline-foreground/[0.06]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={post.image_url ?? ""}
                    alt=""
                    className="h-full w-full object-cover transition-[transform,opacity] duration-300 ease-out group-hover:scale-[1.03] group-hover:opacity-90"
                  />
                </Link>
              ))}
            </div>
          )}
          {!done && (
            <div
              ref={sentinelRef}
              className="flex items-center justify-center py-8 text-subtle"
            >
              {loading && <Spinner />}
            </div>
          )}
        </>
      )}
    </div>
  );
}
