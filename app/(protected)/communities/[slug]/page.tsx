"use client";

import { useParams } from "next/navigation";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useViewer } from "@/components/providers/viewer";
import { PostComposer } from "@/components/post/post-composer";
import { JoinLeaveButton } from "@/components/community/join-leave-button";
import { InvitePanel } from "@/components/community/invite-panel";
import { CommunityCreatorSettings } from "@/components/community/community-creator-settings";
import { CommunityTabs } from "@/components/community/community-tabs";
import { PageHeader } from "@/components/nav/page-header";
import { EmptyState } from "@/components/ui/empty-state";
import { FeedSkeleton } from "@/components/ui/skeleton";
import { CommunitiesIcon, LockIcon } from "@/components/ui/icon";
import { Badge } from "@/components/ui/badge";
import { CommunityAvatar } from "@/components/community/community-avatar";
import { Globe } from "lucide-react";

export default function CommunityPage() {
  const { slug } = useParams<{ slug: string }>();
  const currentUser = useViewer();
  const community = useQuery(api.communities.bySlug, { slug });

  if (community === undefined) {
    return (
      <div>
        <PageHeader title="Community" back />
        <FeedSkeleton count={3} />
      </div>
    );
  }
  if (community === null) {
    return (
      <div>
        <PageHeader title="Community" back />
        <EmptyState
          icon={<CommunitiesIcon />}
          title="Community not found"
          description="It may have been deleted, or the link is wrong."
        />
      </div>
    );
  }

  const canModerate =
    community.role === "creator" || community.role === "moderator";

  return (
    <div>
      <PageHeader title={community.name} back />

      <section className="pt-6">
        <div className="flex items-end justify-between gap-4">
          <CommunityAvatar name={community.name} size="lg" />
          <JoinLeaveButton
            communityId={community.id}
            isMember={community.is_member}
            isCreator={community.role === "creator"}
            privacyType={community.privacy_type}
          />
        </div>

        <div className="mt-4">
          <h1 className="text-[22px] font-semibold tracking-[-0.025em] text-foreground">
            {community.name}
          </h1>
          <div className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
            {community.privacy_type === "invite_only" ? (
              <>
                <LockIcon size={13} /> Invite only
              </>
            ) : (
              <>
                <Globe size={13} aria-hidden /> Public
              </>
            )}
            <span className="text-subtle">·</span>
            <span className="tabular-nums">
              {community.members_count}{" "}
              {community.members_count === 1 ? "member" : "members"}
            </span>
            {community.role && community.role !== "member" && (
              <Badge variant="outline" className="ml-1 capitalize">
                {community.role}
              </Badge>
            )}
          </div>
          {community.description && (
            <p className="mt-3 whitespace-pre-wrap text-[15px] leading-relaxed text-foreground">
              {community.description}
            </p>
          )}
        </div>

        {(community.role === "creator" || canModerate) && (
          <div className="mt-5 flex flex-wrap gap-2">
            {canModerate && <InvitePanel communityId={community.id} communityName={community.name} />}
            {community.role === "creator" && (
              <CommunityCreatorSettings
                community={{
                  id: community.id,
                  name: community.name,
                  description: community.description,
                  privacy_type: community.privacy_type,
                }}
              />
            )}
          </div>
        )}

        {community.is_member && (
          <div className="mt-5">
            <PostComposer
              communities={[{ id: community.id, name: community.name }]}
              fixedCommunityId={community.id}
              author={{
                username: currentUser.username,
                avatar_url: currentUser.avatar_url,
              }}
            />
          </div>
        )}
      </section>

      <div className="mt-6">
        <CommunityTabs
          communityId={community.id}
          membersCount={community.members_count}
          currentUserId={currentUser.id}
          canModerate={canModerate}
        />
      </div>
    </div>
  );
}
