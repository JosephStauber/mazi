import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { LockIcon } from "@/components/ui/icon";
import { Badge } from "@/components/ui/badge";
import { CommunityAvatar } from "@/components/community/community-avatar";
import type { CommunityWithMeta } from "@/lib/types/database";

interface CommunityCardProps {
  community: CommunityWithMeta;
}

/** One row in the Discover list. */
export function CommunityCard({ community }: CommunityCardProps) {
  return (
    <Link
      href={`/communities/${community.slug}`}
      className="group -mx-2 flex items-center gap-3.5 rounded-[var(--radius-md)] px-2 py-3 transition-colors hover:bg-muted/60"
    >
      <CommunityAvatar name={community.name} size="md" />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <h3 className="truncate text-sm font-semibold text-foreground">{community.name}</h3>
          {community.privacy_type === "invite_only" && (
            <LockIcon size={12} className="shrink-0 text-subtle" aria-label="Invite only" />
          )}
          {community.is_member && <Badge className="ml-1">Joined</Badge>}
        </div>
        {community.description && (
          <p className="mt-0.5 line-clamp-1 text-[13px] text-muted-foreground">
            {community.description}
          </p>
        )}
        <p className="mt-0.5 text-xs tabular-nums text-subtle">
          {community.members_count} {community.members_count === 1 ? "member" : "members"}
        </p>
      </div>
      <ChevronRight
        size={16}
        className="shrink-0 text-subtle opacity-0 transition-opacity group-hover:opacity-100"
        aria-hidden
      />
    </Link>
  );
}
