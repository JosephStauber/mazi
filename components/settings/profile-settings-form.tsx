"use client";

import { useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Camera } from "lucide-react";
import { Button, buttonClassName } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Avatar } from "@/components/ui/avatar";
import { LoadingBlock, Spinner } from "@/components/ui/spinner";
import { PageHeader } from "@/components/nav/page-header";
import { useToast } from "@/components/ui/toast";
import { errorMessage } from "@/lib/utils/errors";
import { uploadImage } from "@/lib/utils/upload";
import { AVATAR_MAX_BYTES, IMAGE_ACCEPT, IMAGE_MIME_TYPES } from "@/lib/validators/post";

/**
 * Edit-profile form. Used by full accounts (/settings/profile) and reserved
 * ones (/welcome/profile), so it reads the profile itself rather than relying
 * on the app shell's viewer context.
 */
export function ProfileSettingsForm() {
  const { toast } = useToast();
  const profile = useQuery(api.profiles.me);
  const updateProfile = useMutation(api.profiles.update);
  const setAvatar = useMutation(api.profiles.setAvatar);
  const generateUploadUrl = useMutation(api.files.generateUploadUrl);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  async function handleProfileUpdate(formData: FormData) {
    setLoading(true);
    try {
      await updateProfile({
        username: (formData.get("username") as string) || undefined,
        bio: (formData.get("bio") as string | null) ?? undefined,
      });
      toast("Profile updated", "success");
    } catch (e) {
      toast(errorMessage(e), "error");
    } finally {
      setLoading(false);
    }
  }

  async function handleAvatarUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!IMAGE_MIME_TYPES.includes(file.type)) {
      toast("Use a JPEG, PNG, WebP or GIF image", "error");
      return;
    }
    if (file.size > AVATAR_MAX_BYTES) {
      toast("File must be under 2MB", "error");
      return;
    }
    setUploading(true);
    try {
      const storageId = await uploadImage(file, () => generateUploadUrl());
      await setAvatar({ storageId });
      toast("Avatar updated", "success");
    } catch (err) {
      toast(errorMessage(err), "error");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div>
      <PageHeader title="Edit profile" back />

      {!profile ? (
        <LoadingBlock />
      ) : (
        <div className="space-y-8 pt-6">
          <div className="flex items-center gap-4">
            <div className="relative">
              <Avatar src={profile.avatar_url} alt={profile.username} size="lg" />
              {uploading && (
                <div className="absolute inset-0 flex items-center justify-center rounded-full bg-background/70 text-foreground">
                  <Spinner />
                </div>
              )}
            </div>
            <div>
              <label
                className={buttonClassName({
                  variant: "outline",
                  size: "sm",
                  className: "cursor-pointer focus-within:outline-2 focus-within:outline-ring",
                })}
              >
                <Camera size={14} aria-hidden />
                {uploading ? "Uploading…" : "Change photo"}
                <input
                  type="file"
                  accept={IMAGE_ACCEPT}
                  className="sr-only"
                  disabled={uploading}
                  onChange={handleAvatarUpload}
                />
              </label>
              <p className="mt-2 text-[13px] text-muted-foreground">JPG, PNG, WebP or GIF, up to 2MB.</p>
            </div>
          </div>

          {/* Keyed by id so defaults reset if the profile identity changes. */}
          <form key={profile.id} action={handleProfileUpdate} className="space-y-5">
            <Input
              id="username"
              name="username"
              label="Username"
              autoCapitalize="none"
              spellCheck={false}
              leading={<span className="text-[15px]">@</span>}
              defaultValue={profile.username}
              hint="Letters, numbers, and underscores."
            />
            <Textarea
              id="bio"
              name="bio"
              label="Bio"
              rows={3}
              defaultValue={profile.bio ?? ""}
              maxLength={160}
              placeholder="A line or two about you"
              hint="Up to 160 characters."
            />
            <div className="flex justify-end">
              <Button type="submit" loading={loading}>
                Save changes
              </Button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
