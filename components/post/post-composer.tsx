"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { MentionTextarea } from "@/components/ui/mention-textarea";
import { useToast } from "@/components/ui/toast";
import { ImageIcon, CloseIcon } from "@/components/ui/icon";
import { Select } from "@/components/ui/select";
import { Tooltip } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils/cn";
import { errorMessage } from "@/lib/utils/errors";
import { uploadImage } from "@/lib/utils/upload";
import { IMAGE_ACCEPT, IMAGE_MIME_TYPES, POST_IMAGE_MAX_BYTES } from "@/lib/validators/post";

const MAX = 2000;

interface CommunityOption {
  id: string;
  name: string;
}

interface PostComposerProps {
  communities: CommunityOption[];
  fixedCommunityId?: string;
  redirectOnSuccess?: string;
  author?: { username: string; avatar_url: string | null };
  autoFocus?: boolean;
}

export function PostComposer({
  communities,
  fixedCommunityId,
  redirectOnSuccess,
  author,
  autoFocus,
}: PostComposerProps) {
  const router = useRouter();
  const { toast } = useToast();
  const createPost = useMutation(api.posts.create);
  const generateUploadUrl = useMutation(api.files.generateUploadUrl);
  const [loading, setLoading] = useState(false);
  const [value, setValue] = useState("");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const [communityId, setCommunityId] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  // A ref, not `loading`: two quick Ctrl/Cmd+Enter presses can both run before
  // React re-renders with the new state.
  const submittingRef = useRef(false);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  function autoGrow() {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 360)}px`;
  }

  function setFile(file: File | null) {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    if (!file) {
      setPreviewUrl(null);
      return;
    }
    if (!IMAGE_MIME_TYPES.includes(file.type)) {
      toast("Use a JPEG, PNG, WebP or GIF image", "error");
      // Don't leave the rejected file in the input (it would still be submitted
      // and would fail server-side); clear it and the now-revoked preview.
      removeImage();
      return;
    }
    if (file.size > POST_IMAGE_MAX_BYTES) {
      toast(`Image must be under ${POST_IMAGE_MAX_BYTES / 1024 / 1024}MB`, "error");
      removeImage();
      return;
    }
    setPreviewUrl(URL.createObjectURL(file));
  }

  function onImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    setFile(e.target.files?.[0] ?? null);
  }

  function removeImage() {
    setPreviewUrl(null);
    if (imageInputRef.current) imageInputRef.current.value = "";
  }

  function onDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && imageInputRef.current) {
      const dt = new DataTransfer();
      dt.items.add(file);
      imageInputRef.current.files = dt.files;
      setFile(file);
    }
  }

  async function handleSubmit() {
    // Ctrl/Cmd+Enter bypasses the disabled button, so guard re-entry here.
    if (submittingRef.current) return;
    // The server requires non-empty text (postContentSchema), so an image-only
    // post would fail after upload — gate on text to match that contract.
    if (!value.trim()) {
      toast("Write something to post", "error");
      return;
    }
    const target = fixedCommunityId ?? (communityId || undefined);
    submittingRef.current = true;
    setLoading(true);
    try {
      const file = imageInputRef.current?.files?.[0];
      const imageId =
        file && file.size > 0
          ? await uploadImage(file, () => generateUploadUrl())
          : undefined;
      await createPost({
        content: value,
        communityId: target as Id<"communities"> | undefined,
        imageId,
      });
    } catch (e) {
      toast(errorMessage(e), "error");
      submittingRef.current = false;
      setLoading(false);
      return;
    }
    formRef.current?.reset();
    setValue("");
    setCommunityId("");
    removeImage();
    submittingRef.current = false;
    setLoading(false);
    const sharedWith = target ? communities.find((c) => c.id === target)?.name : null;
    toast(
      !target
        ? "Posted to your profile"
        : sharedWith
          ? `Shared with ${sharedWith}`
          : "Shared with the community",
      "success"
    );
    // Feeds are live queries — no refresh needed.
    if (redirectOnSuccess) router.push(redirectOnSuccess);
  }

  const remaining = MAX - value.length;
  const showCount = remaining <= 200;

  return (
    <form
      ref={formRef}
      // onSubmit rather than `action`: React 19 auto-resets a form after an
      // action, even a failed one, which would drop the attached file while
      // the preview stays. We reset only on success, below.
      onSubmit={(e) => {
        e.preventDefault();
        void handleSubmit();
      }}
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={onDrop}
      className={cn(
        "relative rounded-[var(--radius-xl)] border bg-surface shadow-xs transition-[border-color,box-shadow] duration-150",
        "focus-within:border-border-strong focus-within:shadow-sm",
        dragging ? "border-foreground/40 ring-4 ring-foreground/5" : "border-border"
      )}
    >
      {dragging && (
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center rounded-[inherit] bg-surface/85 text-sm font-medium text-foreground backdrop-blur-[1px]">
          Drop image to attach
        </div>
      )}

      <div className="flex gap-3 px-4 pt-4">
        {author && (
          <Avatar
            src={author.avatar_url}
            alt={author.username}
            size="sm"
            className="hidden sm:flex"
          />
        )}
        <div className="min-w-0 flex-1">
          <MentionTextarea
            ref={textareaRef}
            name="content"
            value={value}
            autoFocus={autoFocus}
            onChange={(v) => {
              setValue(v.slice(0, MAX));
              autoGrow();
            }}
            onInput={autoGrow}
            onKeyDown={(e) => {
              if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
                e.preventDefault();
                formRef.current?.requestSubmit();
              }
            }}
            placeholder={
              author ? `What's new with you, ${author.username}?` : "What's new with you?"
            }
            className="min-h-[76px] w-full resize-none bg-transparent pt-1.5 text-base leading-relaxed text-foreground placeholder:text-subtle focus:outline-none"
            maxLength={MAX}
          />

          {previewUrl && (
            <div className="relative mb-1 mt-2 overflow-hidden rounded-[var(--radius-lg)] border border-border">
              {/* eslint-disable-next-line @next/next/no-img-element -- local blob preview */}
              <img
                src={previewUrl}
                alt="Attached image preview"
                className="max-h-80 w-full object-cover"
              />
              <button
                type="button"
                onClick={removeImage}
                aria-label="Remove image"
                className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-black/65 text-white backdrop-blur-sm transition-colors hover:bg-black/80"
              >
                <CloseIcon size={15} />
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="mt-2 flex items-center gap-1.5 border-t border-border px-3 py-2.5">
        <Tooltip content="Add image">
          <label className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-within:outline-2 focus-within:outline-ring">
            <ImageIcon size={18} />
            <span className="sr-only">Add image</span>
            <input
              ref={imageInputRef}
              type="file"
              name="image"
              accept={IMAGE_ACCEPT}
              className="sr-only"
              onChange={onImageChange}
            />
          </label>
        </Tooltip>

        {!fixedCommunityId && communities.length > 0 && (
          <Select
            variant="pill"
            aria-label="Post to"
            value={communityId}
            onValueChange={setCommunityId}
            options={[
              { value: "", label: "Your followers" },
              ...communities.map((c) => ({ value: c.id, label: c.name })),
            ]}
            className="max-w-[12rem]"
          />
        )}

        <div className="ml-auto flex items-center gap-3">
          {showCount && (
            <span
              aria-live="polite"
              className={cn(
                "text-xs tabular-nums",
                remaining < 20 ? "text-danger" : "text-muted-foreground"
              )}
            >
              {remaining}
            </span>
          )}
          <Button type="submit" size="sm" loading={loading} disabled={!value.trim()}>
            Post
          </Button>
        </div>
      </div>
    </form>
  );
}
