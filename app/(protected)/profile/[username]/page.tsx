"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useViewer } from "@/components/providers/viewer";
import { Avatar } from "@/components/ui/avatar";
import { EmptyState } from "@/components/ui/empty-state";
import { FeedSkeleton, Skeleton } from "@/components/ui/skeleton";
import { buttonClassName } from "@/components/ui/button";
import { CommunityAvatar } from "@/components/community/community-avatar";
import { CalendarDays } from "lucide-react";
import { FollowButton } from "@/components/profile/follow-button";
import { ProfileTabs } from "@/components/profile/profile-tabs";
import { PageHeader } from "@/components/nav/page-header";
import { SettingsIcon, UserPlusIcon } from "@/components/ui/icon";
import { formatJoinDate } from "@/lib/utils/date";

export default function ProfilePage() {
  const { username } = useParams<{ username: string }>();
  const currentUser = useViewer();
  const data = useQuery(api.profiles.byUsername, { username });

  if (data === undefined) {
    return (
      <div>
        <PageHeader title={decodeURIComponent(username)} back />
        <div className="pt-6">
          <Skeleton className="h-[88px] w-[88px] rounded-full" />
          <Skeleton className="mt-4 h-5 w-40" />
          <Skeleton className="mt-2 h-3.5 w-24" />
          <Skeleton className="mt-5 h-3.5 w-56" />
        </div>
        <div className="mt-8">
          <FeedSkeleton count={2} />
        </div>
      </div>
    );
  }
  if (data === null) {
    return (
      <div>
        <PageHeader title="Profile" back />
        <EmptyState
          icon={<UserPlusIcon />}
          title="This account doesn't exist"
          description="Try searching for another username."
        />
      </div>
    );
  }

  const { profile, followers, following, posts_count: postsCount, is_own: isOwnProfile } = data;
  const base = `/profile/${profile.username}`;

  return (
    <div>
      <PageHeader
        title={profile.username}
        subtitle={`${postsCount} ${postsCount === 1 ? "post" : "posts"}`}
        back={!isOwnProfile}
        action={
          isOwnProfile ? (
            <Link
              href="/settings"
              aria-label="Settings"
              className="flex h-9 w-9 items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted"
            >
              <SettingsIcon size={19} />
            </Link>
          ) : undefined
        }
      />

      <section className="pt-6">
        <div className="flex items-end justify-between gap-4">
          <Avatar src={profile.avatar_url} alt={profile.username} size="xl" />
          {isOwnProfile ? (
            <Link
              href="/settings/profile"
              className={buttonClassName({ variant: "outline", size: "sm" })}
            >
              Edit profile
            </Link>
          ) : (
            <FollowButton
              targetUserId={profile.id}
              isFollowing={data.is_following}
              size="sm"
            />
          )}
        </div>

        <div className="mt-4">
          <h1 className="text-[22px] font-semibold tracking-[-0.025em] text-foreground">
            {profile.username}
          </h1>
          <p className="text-sm text-muted-foreground">@{profile.username}</p>
          {profile.bio && (
            <p className="mt-3 whitespace-pre-wrap text-[15px] leading-relaxed text-foreground">
              {profile.bio}
            </p>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm text-muted-foreground">
            <Link href={`${base}/following`} className="transition-colors hover:text-foreground">
              <span className="font-semibold tabular-nums text-foreground">{following}</span>{" "}
              following
            </Link>
            <Link href={`${base}/followers`} className="transition-colors hover:text-foreground">
              <span className="font-semibold tabular-nums text-foreground">{followers}</span>{" "}
              {followers === 1 ? "follower" : "followers"}
            </Link>
            <span className="flex items-center gap-1.5">
              <CalendarDays size={14} className="text-subtle" aria-hidden />
              Joined {formatJoinDate(profile.created_at)}
            </span>
          </div>
        </div>

        {data.communities.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {data.communities.map((community) => (
              <Link
                key={community.id}
                href={`/communities/${community.slug}`}
                className="flex h-7 items-center gap-1.5 rounded-full border border-border bg-surface pl-1 pr-2.5 text-[13px] text-muted-foreground shadow-xs transition-colors hover:border-border-strong hover:text-foreground"
              >
                <CommunityAvatar name={community.name} className="h-5 w-5 rounded-full text-[8px]" />
                {community.name}
              </Link>
            ))}
          </div>
        )}
      </section>

      <div className="mt-6">
        <ProfileTabs
          userId={profile.id}
          postsCount={postsCount}
          currentUserId={currentUser.id}
          isOwnProfile={isOwnProfile}
        />
      </div>
    </div>
  );
}
