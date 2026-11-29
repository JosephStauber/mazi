"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";
import { usePaginatedList } from "@/lib/hooks/use-paginated-list";
import { useViewer } from "@/components/providers/viewer";
import { CommunityCard } from "@/components/community/community-card";
import { CreateCommunityForm } from "@/components/community/create-community-form";
import { CommunityFeedFilter } from "@/components/community/community-feed-filter";
import { InfiniteFeed } from "@/components/feed/infinite-feed";
import { EmptyState } from "@/components/ui/empty-state";
import { FeedSkeleton } from "@/components/ui/skeleton";
import { PageHeader } from "@/components/nav/page-header";
import { CommunitiesIcon } from "@/components/ui/icon";

function CommunitiesView() {
  const viewer = useViewer();
  const communities = useQuery(api.communities.list);
  const memberCommunities = (communities ?? [])
    .filter((c) => c.is_member)
    .map((c) => ({ id: c.id, name: c.name }));

  const communityParam = useSearchParams().get("community");
  const filterId =
    communityParam && memberCommunities.some((c) => c.id === communityParam)
      ? (communityParam as Id<"communities">)
      : undefined;

  const feed = usePaginatedList(
    api.feed.communities,
    filterId ? { communityId: filterId } : {}
  );

  if (communities === undefined) return <FeedSkeleton count={4} />;

  return (
    <>
      <section aria-labelledby="your-feed" className="pt-5">
        <div className="mb-1 flex items-center justify-between gap-3">
          <h2 id="your-feed" className="text-[13px] font-medium text-muted-foreground">
            Your communities
          </h2>
          {memberCommunities.length > 0 && (
            <CommunityFeedFilter memberCommunities={memberCommunities} />
          )}
        </div>

        {memberCommunities.length === 0 ? (
          <EmptyState
            icon={<CommunitiesIcon />}
            title="You haven't joined any yet"
            description="Join a community below and its posts show up here."
            className="py-12"
          />
        ) : (
          <InfiniteFeed
            feed={feed}
            currentUserId={viewer.id}
            empty={
              <EmptyState
                icon={<CommunitiesIcon />}
                title="No posts yet"
                description={
                  filterId
                    ? "Nothing has been posted in this community yet."
                    : "Nothing has been posted in your communities yet."
                }
                className="py-12"
              />
            }
          />
        )}
      </section>

      <section aria-labelledby="discover" className="mt-6 border-t border-border pt-6">
        <h2 id="discover" className="mb-2 text-[13px] font-medium text-muted-foreground">
          Discover
        </h2>
        {communities.length === 0 ? (
          <EmptyState
            icon={<CommunitiesIcon />}
            title="No communities yet"
            description="Start the first one. It takes a few seconds."
          />
        ) : (
          <div className="divide-y divide-border">
            {communities.map((community) => (
              <CommunityCard key={community.id} community={community} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}

export default function CommunitiesPage() {
  return (
    <div>
      <PageHeader title="Communities" action={<CreateCommunityForm />} />
      {/* useSearchParams needs a Suspense boundary in the App Router. */}
      <Suspense fallback={<FeedSkeleton count={4} />}>
        <CommunitiesView />
      </Suspense>
    </div>
  );
}
