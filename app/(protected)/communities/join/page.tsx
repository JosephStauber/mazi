"use client";

import { Suspense, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { LoadingBlock } from "@/components/ui/spinner";
import { EmptyState } from "@/components/ui/empty-state";
import { CommunityAvatar } from "@/components/community/community-avatar";
import { CommunitiesIcon } from "@/components/ui/icon";
import { errorMessage } from "@/lib/utils/errors";

function JoinByToken() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get("token");

  const invite = useQuery(api.communities.inviteByToken, token ? { token } : "skip");
  const acceptInvite = useMutation(api.communities.acceptInvite);
  const [accepting, setAccepting] = useState(false);
  const [acceptError, setAcceptError] = useState<string | null>(null);

  const error =
    acceptError ??
    (!token
      ? "No invite token provided"
      : invite === null
        ? "Invite not found or already used"
        : null);

  async function handleAccept() {
    if (!invite) return;
    setAccepting(true);
    try {
      const { slug } = await acceptInvite({ inviteId: invite.id });
      router.push(`/communities/${slug}`);
    } catch (e) {
      setAcceptError(errorMessage(e));
      setAccepting(false);
    }
  }

  if (token && invite === undefined) return <LoadingBlock className="py-24" />;

  if (error || !invite) {
    return (
      <EmptyState
        icon={<CommunitiesIcon />}
        title="Invite unavailable"
        description={error ?? undefined}
        className="py-24"
      >
        <Button variant="outline" size="sm" onClick={() => router.push("/communities")}>
          Back to communities
        </Button>
      </EmptyState>
    );
  }

  return (
    <div className="flex justify-center py-16">
      <Card className="w-full max-w-sm p-6 text-center">
        <CommunityAvatar name={invite.community.name} size="lg" className="mx-auto" />
        <p className="mt-5 text-[13px] text-muted-foreground">You&apos;re invited to join</p>
        <h2 className="mt-1 text-xl font-semibold tracking-[-0.02em] text-foreground">
          {invite.community.name}
        </h2>
        {invite.community.description && (
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {invite.community.description}
          </p>
        )}
        <Button onClick={handleAccept} loading={accepting} fullWidth size="lg" className="mt-6">
          Join community
        </Button>
        <Button
          variant="ghost"
          fullWidth
          className="mt-2"
          onClick={() => router.push("/communities")}
        >
          Not now
        </Button>
      </Card>
    </div>
  );
}

export default function JoinByTokenPage() {
  return (
    <Suspense
      fallback={<LoadingBlock className="py-24" />}
    >
      <JoinByToken />
    </Suspense>
  );
}
