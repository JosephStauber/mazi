"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { NotificationItem } from "@/components/notification/notification-item";
import { MarkAllReadButton } from "@/components/notification/mark-all-read-button";
import { EmptyState } from "@/components/ui/empty-state";
import { RowSkeleton } from "@/components/ui/skeleton";
import { PageHeader } from "@/components/nav/page-header";
import { BellIcon } from "@/components/ui/icon";
import type { NotificationWithActor } from "@/lib/types/database";

/**
 * Back-to-back likes on the same post read as one line ("mom and dad liked
 * your post"). Display-only: each notification row is unchanged underneath.
 */
function groupLikes(list: NotificationWithActor[]) {
  const groups: NotificationWithActor[][] = [];
  for (const n of list) {
    const last = groups[groups.length - 1];
    if (
      last &&
      n.type === "like" &&
      last[0].type === "like" &&
      n.post_id !== null &&
      last[0].post_id === n.post_id
    ) {
      last.push(n);
    } else {
      groups.push([n]);
    }
  }
  return groups;
}

export default function NotificationsPage() {
  const notifications = useQuery(api.notifications.list);
  const hasUnread = notifications?.some((n) => !n.read) ?? false;

  return (
    <div>
      <PageHeader
        title="Notifications"
        action={hasUnread ? <MarkAllReadButton /> : undefined}
      />

      {notifications === undefined ? (
        <RowSkeleton count={6} />
      ) : notifications.length === 0 ? (
        <EmptyState
          icon={<BellIcon />}
          title="Nothing new"
          description="When someone replies, mentions you or invites you somewhere, it shows up here."
        />
      ) : (
        <div className="divide-y divide-border">
          {groupLikes(notifications).map(([lead, ...others]) => (
            <NotificationItem key={lead.id} notification={lead} others={others} />
          ))}
        </div>
      )}
    </div>
  );
}
