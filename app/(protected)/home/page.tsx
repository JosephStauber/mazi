"use client";

import Link from "next/link";
import { api } from "@/convex/_generated/api";
import { usePaginatedList } from "@/lib/hooks/use-paginated-list";
import { useViewer } from "@/components/providers/viewer";
import { InfiniteFeed } from "@/components/feed/infinite-feed";
import { Greeting } from "@/components/feed/greeting";
import { PageHeader } from "@/components/nav/page-header";
import { EmptyState } from "@/components/ui/empty-state";
import { buttonClassName } from "@/components/ui/button";
import { HomeIcon } from "@/components/ui/icon";

export default function HomePage() {
  const viewer = useViewer();
  const feed = usePaginatedList(api.feed.following, {});

  return (
    <div>
      {/* Mobile only: the mark and the bell. The greeting is the heading. */}
      <PageHeader className="md:hidden" />
      <Greeting
        username={viewer.username}
        viewerId={viewer.id}
        posts={feed.firstLoad ? null : feed.items}
      />
      <InfiniteFeed
        feed={feed}
        currentUserId={viewer.id}
        endOfFeed="caught-up"
        empty={
          <EmptyState
            icon={<HomeIcon />}
            title="It's quiet in here"
            description="Follow your family and close friends. Only their posts show up here."
          >
            <div className="flex gap-2">
              <Link href="/search" className={buttonClassName({ size: "sm" })}>
                Find people
              </Link>
              <Link
                href="/communities"
                className={buttonClassName({ size: "sm", variant: "outline" })}
              >
                Browse communities
              </Link>
            </div>
          </EmptyState>
        }
      />
    </div>
  );
}
