"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Modal, ModalActions } from "@/components/ui/modal";
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from "@/components/ui/dropdown-menu";
import { FormError } from "@/components/auth/auth-shell";
import { EditIcon, MoreIcon, TrashIcon } from "@/components/ui/icon";
import { errorMessage } from "@/lib/utils/errors";

interface CommunityCreatorSettingsProps {
  community: {
    id: string;
    name: string;
    description: string | null;
    privacy_type: "public" | "invite_only";
  };
}

export const PRIVACY_OPTIONS = [
  { value: "public", label: "Public", description: "Anyone can find and join" },
  { value: "invite_only", label: "Invite only", description: "People join by invite" },
];

/** Creator tools: a "Manage" menu → edit dialog / delete confirmation. */
export function CommunityCreatorSettings({
  community,
}: CommunityCreatorSettingsProps) {
  const router = useRouter();
  const updateCommunity = useMutation(api.communities.update);
  const deleteCommunity = useMutation(api.communities.remove);
  const communityId = community.id as Id<"communities">;
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [editLoading, setEditLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [dialogError, setDialogError] = useState<string | null>(null);

  async function handleEditSubmit(formData: FormData) {
    setEditLoading(true);
    setFormError(null);
    try {
      await updateCommunity({
        communityId,
        name: (formData.get("name") as string) ?? "",
        description: (formData.get("description") as string) || undefined,
        privacyType: formData.get("privacy_type") === "invite_only" ? "invite_only" : "public",
      });
      setEditOpen(false);
    } catch (e) {
      setFormError(errorMessage(e));
    } finally {
      setEditLoading(false);
    }
  }

  async function handleConfirmDelete() {
    setDeleteLoading(true);
    setDialogError(null);
    try {
      await deleteCommunity({ communityId });
      setDeleteOpen(false);
      router.push("/communities");
    } catch (e) {
      setDialogError(errorMessage(e));
    } finally {
      setDeleteLoading(false);
    }
  }

  return (
    <>
      <Menu>
        <MenuTrigger asChild>
          <Button variant="outline" size="sm" leftIcon={<MoreIcon size={15} />}>
            Manage
          </Button>
        </MenuTrigger>
        <MenuContent align="start">
          <MenuItem
            icon={<EditIcon size={16} />}
            onSelect={() => {
              setFormError(null);
              setEditOpen(true);
            }}
          >
            Edit details
          </MenuItem>
          <MenuSeparator />
          <MenuItem
            destructive
            icon={<TrashIcon size={16} />}
            onSelect={() => {
              setDialogError(null);
              setDeleteOpen(true);
            }}
          >
            Delete community
          </MenuItem>
        </MenuContent>
      </Menu>

      <Modal
        open={editOpen}
        onClose={() => !editLoading && setEditOpen(false)}
        title="Edit community"
      >
        <form action={handleEditSubmit} className="mt-5 space-y-4">
          <Input
            id="edit-community-name"
            name="name"
            label="Name"
            defaultValue={community.name}
            required
            maxLength={50}
          />
          <Textarea
            id="edit-community-description"
            name="description"
            label="Description"
            defaultValue={community.description ?? ""}
            maxLength={300}
            rows={3}
            placeholder="What is this community about?"
          />
          <Select
            id="edit-privacy"
            name="privacy_type"
            label="Who can join"
            defaultValue={community.privacy_type}
            options={PRIVACY_OPTIONS}
          />
          <FormError>{formError}</FormError>
          <ModalActions>
            <Button variant="outline" onClick={() => setEditOpen(false)} disabled={editLoading}>
              Cancel
            </Button>
            <Button type="submit" loading={editLoading}>
              Save changes
            </Button>
          </ModalActions>
        </form>
      </Modal>

      <Modal
        open={deleteOpen}
        onClose={() => !deleteLoading && setDeleteOpen(false)}
        title="Delete this community?"
        hideClose
        description={
          <>
            <span className="font-medium text-foreground">{community.name}</span> and
            all of its posts, members, and invites will be permanently removed. This
            can&rsquo;t be undone.
          </>
        }
      >
        {dialogError && (
          <div className="mt-4">
            <FormError>{dialogError}</FormError>
          </div>
        )}
        <ModalActions>
          <Button variant="outline" onClick={() => setDeleteOpen(false)} disabled={deleteLoading}>
            Cancel
          </Button>
          <Button variant="danger" loading={deleteLoading} onClick={handleConfirmDelete}>
            Delete community
          </Button>
        </ModalActions>
      </Modal>
    </>
  );
}
