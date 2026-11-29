"use client";

import { useState } from "react";
import { useMutation } from "convex/react";
import { Link2 } from "lucide-react";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/ui/toast";
import { UserPlusIcon } from "@/components/ui/icon";
import { CopyField } from "@/components/reserve/copy-field";
import { errorMessage } from "@/lib/utils/errors";

interface InvitePanelProps {
  communityId: string;
  communityName: string;
}

/** "Invite people" button → dialog: invite by username, or share a link. */
export function InvitePanel({ communityId, communityName }: InvitePanelProps) {
  const { toast } = useToast();
  const inviteByUsername = useMutation(api.communities.inviteByUsername);
  const createInviteLink = useMutation(api.communities.createInviteLink);
  const revokeInviteLinks = useMutation(api.communities.revokeInviteLinks);
  const id = communityId as Id<"communities">;
  const [open, setOpen] = useState(false);
  const [username, setUsername] = useState("");
  const [invite, setInvite] = useState<{ url: string; expiresAt: number } | null>(null);
  const [inviting, setInviting] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [revoking, setRevoking] = useState(false);

  async function handleInviteByUsername() {
    const name = username.trim().replace(/^@/, "");
    if (!name) return;
    setInviting(true);
    try {
      await inviteByUsername({ communityId: id, username: name });
      toast(`Invite sent to @${name}`, "success");
      setUsername("");
    } catch (e) {
      toast(errorMessage(e), "error");
    } finally {
      setInviting(false);
    }
  }

  async function handleGenerateLink() {
    setGenerating(true);
    try {
      const { token, expiresAt } = await createInviteLink({ communityId: id });
      setInvite({ url: `${window.location.origin}/communities/join?token=${token}`, expiresAt });
    } catch (e) {
      toast(errorMessage(e), "error");
    } finally {
      setGenerating(false);
    }
  }

  async function handleRevokeLinks() {
    setRevoking(true);
    try {
      const { revoked } = await revokeInviteLinks({ communityId: id });
      setInvite(null);
      toast(
        revoked > 0
          ? `Turned off ${revoked} invite ${revoked === 1 ? "link" : "links"}`
          : "There were no active invite links",
        "success"
      );
    } catch (e) {
      toast(errorMessage(e), "error");
    } finally {
      setRevoking(false);
    }
  }

  return (
    <>
      <Button
        variant="outline"
        size="sm"
        leftIcon={<UserPlusIcon size={15} />}
        onClick={() => setOpen(true)}
      >
        Invite people
      </Button>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={`Invite to ${communityName}`}
        description="Invite someone by username, or share a link anyone can use to join."
      >
        <form
          className="mt-5 flex items-end gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            handleInviteByUsername();
          }}
        >
          <div className="min-w-0 flex-1">
            <Input
              label="Username"
              placeholder="username"
              autoCapitalize="none"
              spellCheck={false}
              leading={<span className="text-[15px]">@</span>}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <Button type="submit" loading={inviting} disabled={!username.trim()} className="h-10">
            Send invite
          </Button>
        </form>

        <div className="mt-6 border-t border-border pt-5">
          <p className="text-[13px] font-medium text-foreground">Invite link</p>
          <p className="mt-0.5 text-[13px] text-muted-foreground">
            {invite
              ? `Anyone with this link can join until ${new Date(invite.expiresAt).toLocaleDateString(undefined, { month: "short", day: "numeric" })}.`
              : "Anyone with the link can join. Links stop working after 7 days."}
          </p>
          <div className="mt-3">
            {invite ? (
              <CopyField value={invite.url} label="Invite link" />
            ) : (
              <Button
                variant="outline"
                onClick={handleGenerateLink}
                loading={generating}
                leftIcon={<Link2 size={15} aria-hidden />}
              >
                Create invite link
              </Button>
            )}
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleRevokeLinks}
            loading={revoking}
            className="mt-3 -ml-3 text-muted-foreground"
          >
            Turn off all invite links
          </Button>
        </div>
      </Modal>
    </>
  );
}
