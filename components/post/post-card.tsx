"use client";

import Link from "next/link";
import Image from "next/image";
import { memo, useRef, useState } from "react";
import { motion } from "motion/react";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { IconButton } from "@/components/ui/icon-button";
import { Modal, ModalActions } from "@/components/ui/modal";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@/components/ui/dropdown-menu";
import { fieldClassName } from "@/components/ui/input";
import { RichText } from "@/components/ui/rich-text";
import { useToast } from "@/components/ui/toast";
import {
  HeartIcon,
  CommentIcon,
  ShareIcon,
  MoreIcon,
  EditIcon,
  TrashIcon,
} from "@/components/ui/icon";
import type { PostWithAuthor } from "@/lib/types/database";
import { formatClock, formatRelative } from "@/lib/utils/date";
import { cn } from "@/lib/utils/cn";
import { errorMessage } from "@/lib/utils/errors";

interface PostCardProps {
  post: PostWithAuthor;
  currentUserId: string;
  canModerate?: boolean;
  /**
   * "clock" when the post sits under a feed day heading ("6:12 pm");
   * "relative" ("2h") where there's no heading, like the post page.
   */
  timeStyle?: "relative" | "clock";
}

function PostCardImpl({
  post,
  currentUserId,
  canModerate,
  timeStyle = "relative",
}: PostCardProps) {
  const { toast } = useToast();
  const toggleLike = useMutation(api.posts.toggleLike);
  const editPost = useMutation(api.posts.edit);
  const deletePost = useMutation(api.posts.remove);
  const postId = post.id as Id<"posts">;

  // Live values come from the query; `optimisticLike` only bridges the gap
  // while a like mutation is in flight.
  const [optimisticLike, setOptimisticLike] = useState<boolean | null>(null);
  const liked = optimisticLike ?? post.liked_by_user;
  const likesCount =
    optimisticLike === null || optimisticLike === post.liked_by_user
      ? post.likes_count
      : post.likes_count + (optimisticLike ? 1 : -1);
  const [burst, setBurst] = useState(false);

  const content = post.content;
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState(post.content);
  const [savingEdit, setSavingEdit] = useState(false);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleted, setDeleted] = useState(false);

  const lastTap = useRef(0);

  const isOwner = post.author_id === currentUserId;

  function applyLike(next: boolean) {
    setOptimisticLike(next);
    toggleLike({ postId })
      .catch(() => toast("Couldn't update like", "error"))
      .finally(() => setOptimisticLike(null));
  }

  function handleLike() {
    applyLike(!liked);
  }

  function likeFromImage() {
    if (!liked) applyLike(true);
    setBurst(true);
    setTimeout(() => setBurst(false), 850);
  }

  function handleImageActivate(e: React.MouseEvent) {
    // Keyboard activation reports detail 0 — like immediately. Pointer taps
    // keep the double-tap gesture so a single tap doesn't like accidentally.
    if (e.detail === 0) {
      likeFromImage();
      return;
    }
    const now = Date.now();
    if (now - lastTap.current < 300) {
      likeFromImage();
      lastTap.current = 0;
    } else {
      lastTap.current = now;
    }
  }

  async function handleShare() {
    const url = `${window.location.origin}/post/${post.id}`;
    if (navigator.share) {
      try {
        await navigator.share({ url, title: "Mazi post" });
        return;
      } catch {
        return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      toast("Link copied", "success");
    } catch {
      toast("Couldn't copy link", "error");
    }
  }

  async function saveEdit() {
    const trimmed = editValue.trim();
    if (!trimmed) return;
    setSavingEdit(true);
    try {
      await editPost({ postId, content: trimmed });
    } catch (e) {
      toast(errorMessage(e), "error");
      return;
    } finally {
      setSavingEdit(false);
    }
    setEditing(false);
    toast("Post updated", "success");
  }

  async function confirmDelete() {
    setDeleting(true);
    try {
      await deletePost({ postId });
    } catch (e) {
      toast(errorMessage(e), "error");
      return;
    } finally {
      setDeleting(false);
    }
    setConfirmOpen(false);
    setDeleted(true);
    toast("Post deleted", "success");
  }

  if (deleted) return null;

  const profileHref = `/profile/${post.author.username}`;

  return (
    <article className="flex gap-3 py-4 [contain-intrinsic-size:auto_240px] [content-visibility:auto]">
      <Link href={profileHref} className="shrink-0" aria-label={post.author.username}>
        <Avatar src={post.author.avatar_url} alt={post.author.username} size="sm" />
      </Link>

      <div className="min-w-0 flex-1">
        <div className="flex h-6 items-center gap-2">
          <div className="flex min-w-0 flex-1 items-baseline gap-1.5 leading-tight">
            <Link
              href={profileHref}
              className="min-w-0 shrink truncate text-[15px] font-semibold text-foreground hover:underline hover:decoration-1 hover:underline-offset-2"
            >
              {post.author.username}
            </Link>
            {post.community && (
              <Link
                href={`/communities/${post.community.slug}`}
                className="min-w-0 shrink-[2] truncate text-[13px] text-muted-foreground transition-colors hover:text-foreground"
              >
                <span className="text-subtle">in </span>
                {post.community.name}
              </Link>
            )}
            <span aria-hidden className="text-[13px] text-subtle">·</span>
            <Link
              href={`/post/${post.id}`}
              className="shrink-0 text-[13px] tabular-nums text-subtle transition-colors hover:text-muted-foreground"
            >
              <time dateTime={post.created_at}>{timeStyle === "clock"
                  ? formatClock(post.created_at)
                  : formatRelative(post.created_at)}
              </time>
            </Link>
          </div>

          {(isOwner || canModerate) && (
            <Menu>
              <MenuTrigger asChild>
                <IconButton label="Post options" size="sm" className="-my-1 -mr-1.5 text-subtle">
                  <MoreIcon size={18} />
                </IconButton>
              </MenuTrigger>
              <MenuContent>
                {isOwner && (
                  <MenuItem
                    icon={<EditIcon size={16} />}
                    onSelect={() => {
                      setEditing(true);
                      setEditValue(content);
                    }}
                  >
                    Edit post
                  </MenuItem>
                )}
                <MenuItem
                  destructive
                  icon={<TrashIcon size={16} />}
                  onSelect={() => setConfirmOpen(true)}
                >
                  Delete post
                </MenuItem>
              </MenuContent>
            </Menu>
          )}
        </div>

        {editing ? (
          <div className="mt-1 space-y-2.5">
            <textarea
              autoFocus
              value={editValue}
              maxLength={2000}
              onChange={(e) => setEditValue(e.target.value)}
              aria-label="Edit post"
              className={cn(fieldClassName, "resize-none px-3 py-2.5 leading-relaxed")}
              rows={3}
            />
            <div className="flex justify-end gap-2">
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setEditing(false)}
                disabled={savingEdit}
              >
                Cancel
              </Button>
              <Button size="sm" loading={savingEdit} onClick={saveEdit}>
                Save
              </Button>
            </div>
          </div>
        ) : (
          content && (
            <RichText text={content} className="mt-1 text-[15px] leading-[1.55]" />
          )
        )}

        {post.image_url && (
          <button
            type="button"
            onClick={handleImageActivate}
            aria-label={liked ? "Post liked" : "Double-tap to like"}
            className="relative mt-3 block max-h-[560px] w-full cursor-pointer overflow-hidden rounded-[var(--radius-lg)] border border-border bg-muted"
          >
            <Image
              src={post.image_url}
              alt={content.slice(0, 80) || "Post image"}
              width={1080}
              height={1080}
              // Served by /api/images, which checks access with the viewer's
              // cookies — the optimizer can't fetch it on their behalf.
              unoptimized
              className="h-auto w-full object-cover"
            />
            {burst && (
              <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <span className="animate-heart-burst text-white drop-shadow-lg">
                  <HeartIcon filled size={84} />
                </span>
              </span>
            )}
          </button>
        )}

        <div className="-ml-2 mt-2 flex items-center gap-1 text-muted-foreground">
          <button
            type="button"
            onClick={handleLike}
            aria-label={liked ? "Unlike" : "Like"}
            aria-pressed={liked}
            className={cn(
              "flex h-8 items-center gap-1 rounded-full pl-2 pr-2.5 text-[13px] tabular-nums transition-colors",
              liked ? "text-accent" : "hover:text-foreground"
            )}
          >
            <motion.span
              initial={false}
              animate={liked ? { scale: [1, 1.3, 0.92, 1] } : { scale: 1 }}
              transition={{ duration: 0.38, ease: "easeOut" }}
              className="flex"
            >
              <HeartIcon filled={liked} size={18} />
            </motion.span>
            <span className={cn("min-w-[1ch]", likesCount === 0 && "invisible")}>{likesCount}</span>
          </button>

          <Link
            href={`/post/${post.id}`}
            aria-label={`Comments (${post.comments_count})`}
            className="flex h-8 items-center gap-1 rounded-full pl-2 pr-2.5 text-[13px] tabular-nums transition-colors hover:text-foreground"
          >
            <CommentIcon size={18} />
            <span className={cn("min-w-[1ch]", post.comments_count === 0 && "invisible")}>
              {post.comments_count}
            </span>
          </Link>

          <IconButton
            label="Share post"
            size="sm"
            onClick={handleShare}
            className="ml-auto text-muted-foreground"
          >
            <ShareIcon size={17} />
          </IconButton>
        </div>
      </div>

      <Modal
        open={confirmOpen}
        onClose={() => !deleting && setConfirmOpen(false)}
        title="Delete this post?"
        description="The post and its comments will be permanently removed. This can't be undone."
        hideClose
      >
        <ModalActions>
          <Button
            variant="outline"
            onClick={() => setConfirmOpen(false)}
            disabled={deleting}
          >
            Cancel
          </Button>
          <Button variant="danger" loading={deleting} onClick={confirmDelete}>
            Delete
          </Button>
        </ModalActions>
      </Modal>
    </article>
  );
}

/**
 * Memoized so growing a feed (each "load more" appends a page and re-renders the
 * list) doesn't re-render every already-mounted card — props are the post plus
 * two primitives, so a shallow compare is safe. Paired with `content-visibility`
 * on the article, off-screen cards in a long feed skip render/layout work too.
 */
export const PostCard = memo(PostCardImpl);
