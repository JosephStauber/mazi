"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Modal, ModalActions } from "@/components/ui/modal";
import { Select } from "@/components/ui/select";
import { PRIVACY_OPTIONS } from "@/components/community/community-creator-settings";
import { useToast } from "@/components/ui/toast";
import { PlusIcon } from "@/components/ui/icon";
import { errorMessage } from "@/lib/utils/errors";

export function CreateCommunityForm() {
  const { toast } = useToast();
  const router = useRouter();
  const createCommunity = useMutation(api.communities.create);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    try {
      const { slug } = await createCommunity({
        name: (formData.get("name") as string) ?? "",
        description: (formData.get("description") as string) || undefined,
        privacyType: formData.get("privacy_type") === "invite_only" ? "invite_only" : "public",
      });
      setOpen(false);
      router.push(`/communities/${slug}`);
    } catch (e) {
      toast(errorMessage(e), "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Button size="sm" leftIcon={<PlusIcon size={15} strokeWidth={2.25} />} onClick={() => setOpen(true)}>
        New
      </Button>

      <Modal
        open={open}
        onClose={() => !loading && setOpen(false)}
        title="New community"
        description="A space for people to gather around a shared interest."
      >
        <form action={handleSubmit} className="mt-5 space-y-4">
          <Input
            name="name"
            label="Name"
            placeholder="e.g. Thursday Book Club"
            maxLength={50}
            required
            autoFocus
          />
          <Textarea
            name="description"
            label="Description"
            placeholder="What's this community about?"
            maxLength={300}
            rows={3}
          />
          <Select
            id="privacy_type"
            name="privacy_type"
            label="Who can join"
            defaultValue="public"
            options={PRIVACY_OPTIONS}
          />
          <ModalActions>
            <Button variant="outline" onClick={() => setOpen(false)} disabled={loading}>
              Cancel
            </Button>
            <Button type="submit" loading={loading}>
              Create community
            </Button>
          </ModalActions>
        </form>
      </Modal>
    </>
  );
}
