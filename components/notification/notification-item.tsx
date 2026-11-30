"use client";

import { useState } from "react";
import Link from "next/link";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import {
  HeartIcon,
  CommentIcon,
  UserPlusIcon,
  CommunitiesIcon,
  AtIcon,
  BellIcon,
  CheckIcon,
} from "@/components/ui/icon";
import { cn } from "@/lib/utils/cn";
import type { NotificationWithActor, NotificationType } from "@/lib/types/database";
import { formatRelative } from "@/lib/utils/date";
import { errorMessage } from "@/lib/utils/errors";

interface NotificationItemProps {
  notification: NotificationWithActor;
  /** Older notifications folded into this one (likes on the same post). */
  others?: NotificationWithActor[];
}

/** "mom", "mom and dad", "mom, dad and sam", "mom, dad and 3 others". */
function actorNames(all: NotificationWithActor[]): string {
  const names = all.map((n) => n.actor?.username ?? "Someone");
  if (names.length <= 1) return names[0] ?? "Someone";
  if (names.length === 2) return `${names[0]} and ${names[1]}`;
  if (names.length === 3) return `${names[0]}, ${names[1]} and ${names[2]}`;
  return `${names[0]}, ${names[1]} and ${names.length - 2} others`;
}

/** The action phrase after the actor's name. */
function action(n: NotificationWithActor): string {
  switch (n.type) {
    case "like":
      return "liked your post";
    case "comment":
      return "commented on your post";
    case "follow":
      return "followed you";
    case "community_invite":
      return `invited you to ${n.community?.name ?? "a community"}`;
    case "mention":
      return n.comment_id ? "mentioned you in a comment" : "mentioned you in a post";
    default:
      return "sent you a notification";
  }
}

const badge: Record<
  NotificationType,
  { icon: typeof HeartIcon; className: string }
> = {
  like: { icon: HeartIcon, className: "bg-accent text-accent-foreground" },
  comment: { icon: CommentIcon, className: "bg-foreground text-background" },
  follow: { icon: UserPlusIcon, className: "bg-foreground text-background" },
  community_invite: {
    icon: CommunitiesIcon,
    className: "bg-foreground text-background",
  },
  mention: { icon: AtIcon, className: "bg-foreground text-background" },
};

export function NotificationItem({ notification: lead, others = [] }: NotificationItemProps) {
  const group = [lead, ...others];
  // The row is unread while any notification folded into it is.
  const n = { ...lead, read: group.every((g) => g.read) };
  const { toast } = useToast();
  const markRead = useMutation(api.notifications.markRead);
  const acceptInvite = useMutation(api.communities.acceptInvite);
  const declineInvite = useMutation(api.communities.declineInvite);
  const [handled, setHandled] = useState<null | "accepted" | "declined">(null);
  const [busy, setBusy] = useState(false);

  function handleRead() {
    // Best-effort: a failed mark-read isn't worth surfacing.
    for (const g of group) {
      if (!g.read) markRead({ notificationId: g.id as Id<"notifications"> }).catch(() => {});
    }
  }

  async function respond(action: "accept" | "decline") {
    if (!n.pending_invite_id) return;
    const inviteId = n.pending_invite_id as Id<"communityInvites">;
    setBusy(true);
    try {
      if (action === "accept") await acceptInvite({ inviteId });
      else await declineInvite({ inviteId });
    } catch (e) {
      toast(errorMessage(e), "error");
      return;
    } finally {
      setBusy(false);
    }
    setHandled(action === "accept" ? "accepted" : "declined");
    toast(
      action === "accept"
        ? `Joined ${n.community?.name ?? "community"}`
        : "Invite declined",
      "success"
    );
  }

  const href =
    n.type === "follow" && n.actor
      ? `/profile/${n.actor.username}`
      : n.type === "community_invite" && n.community
        ? `/communities/${n.community.slug}`
        : n.post_id
          ? `/post/${n.post_id}`
          : n.actor
            ? `/profile/${n.actor.username}`
            : "/home";

  const Badge = badge[n.type]?.icon ?? BellIcon;
  const badgeClass = badge[n.type]?.className ?? "bg-foreground text-background";

  return (
    <div
      className={cn(
        "relative -mx-4 flex items-start gap-3 px-4 py-3.5 transition-colors sm:-mx-6 sm:px-6",
        !n.read && "bg-surface-2"
      )}
    >
      {!n.read && (
        <span
          aria-label="Unread"
          className="absolute left-1.5 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-accent sm:left-2.5"
        />
      )}

      <div className="relative shrink-0">
        {n.actor ? (
          <Link href={`/profile/${n.actor.username}`} aria-label={n.actor.username}>
            <Avatar src={n.actor.avatar_url} alt={n.actor.username} size="md" />
          </Link>
        ) : (
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <BellIcon size={18} />
          </div>
        )}
        <span
          aria-hidden
          className={`absolute -bottom-1 -right-1 flex h-[18px] w-[18px] items-center justify-center rounded-full ring-2 ring-background ${badgeClass}`}
        >
          <Badge size={10} filled strokeWidth={2.5} />
        </span>
      </div>

      <div className="min-w-0 flex-1 pt-0.5">
        <Link href={href} onClick={handleRead} className="block rounded-[var(--radius-sm)]">
          <p className="text-sm leading-snug text-muted-foreground">
            <span className="font-semibold text-foreground">{actorNames(group)}</span>{" "}
            <span className={n.read ? undefined : "text-foreground"}>{action(n)}</span>
            <span className="text-subtle"> · </span>
            <time dateTime={n.created_at} className="whitespace-nowrap tabular-nums text-subtle">
              {formatRelative(n.created_at)}
            </time>
          </p>
        </Link>

        {n.type === "community_invite" && n.pending_invite_id && !handled && (
          <div className="mt-2.5 flex gap-2">
            <Button size="sm" onClick={() => respond("accept")} loading={busy}>
              Accept
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => respond("decline")}
              disabled={busy}
            >
              Decline
            </Button>
          </div>
        )}
        {handled && (
          <p className="mt-1.5 flex items-center gap-1.5 text-[13px] text-muted-foreground">
            <CheckIcon size={13} />
            {handled === "accepted" ? "Joined" : "Declined"}
          </p>
        )}
      </div>
    </div>
  );
}
