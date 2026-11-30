"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { IconButton } from "@/components/ui/icon-button";
import { EmptyState } from "@/components/ui/empty-state";
import { RichText } from "@/components/ui/rich-text";
import { MentionTextarea } from "@/components/ui/mention-textarea";
import { useToast } from "@/components/ui/toast";
import { CommentIcon, MoreIcon, EditIcon, TrashIcon } from "@/components/ui/icon";
import { RowSkeleton } from "@/components/ui/skeleton";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@/components/ui/dropdown-menu";
import { fieldClassName } from "@/components/ui/input";
import { cn } from "@/lib/utils/cn";
import type { CommentWithAuthor, Profile } from "@/lib/types/database";
import { usePaginatedList } from "@/lib/hooks/use-paginated-list";
import { formatRelative } from "@/lib/utils/date";
import { errorMessage } from "@/lib/utils/errors";

interface CommentListProps {
  postId: string;
  currentUser: Profile;
  canModerate?: boolean;
}

function rootIdOf(
  comment: CommentWithAuthor,
  byId: Map<string, CommentWithAuthor>
): string {
  let cur = comment;
  const seen = new Set<string>();
  while (cur.parent_id && byId.has(cur.parent_id) && !seen.has(cur.id)) {
    seen.add(cur.id);
    cur = byId.get(cur.parent_id)!;
  }
  return cur.id;
}

export function CommentList({
  postId,
  currentUser,
  canModerate,
}: CommentListProps) {
  const { toast } = useToast();
  // Live: comments from other people appear as they're posted. Pages are by
  // root comment and carry their replies (convex/comments.ts).
  const list = usePaginatedList(
    api.comments.list,
    { postId: postId as Id<"posts"> },
    10
  );
  const comments = list.items;
  const createComment = useMutation(api.comments.create);
  const deleteComment = useMutation(api.comments.remove);
  const [value, setValue] = useState("");
  const [loading, setLoading] = useState(false);
  const taRef = useRef<HTMLTextAreaElement>(null);
  const submittingRef = useRef(false);

  const { roots, repliesByRoot } = useMemo(() => {
    const byId = new Map(comments.map((c) => [c.id, c]));
    const roots: CommentWithAuthor[] = [];
    const repliesByRoot = new Map<string, CommentWithAuthor[]>();
    for (const c of comments) {
      const root = rootIdOf(c, byId);
      if (root === c.id) {
        roots.push(c);
      } else {
        const list = repliesByRoot.get(root) ?? [];
        list.push(c);
        repliesByRoot.set(root, list);
      }
    }
    const byTime = (a: CommentWithAuthor, b: CommentWithAuthor) =>
      a.created_at.localeCompare(b.created_at);
    roots.sort(byTime);
    repliesByRoot.forEach((list) => list.sort(byTime));
    return { roots, repliesByRoot };
  }, [comments]);

  function grow() {
    const el = taRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  }

  async function submitTopLevel() {
    const content = value.trim();
    // Ref guard: Ctrl/Cmd+Enter can fire again before React re-renders.
    if (!content || submittingRef.current) return;
    submittingRef.current = true;
    setLoading(true);
    setValue("");
    if (taRef.current) taRef.current.style.height = "auto";
    try {
      await createComment({ postId: postId as Id<"posts">, content });
    } catch (e) {
      setValue(content);
      toast(errorMessage(e), "error");
    } finally {
      submittingRef.current = false;
      setLoading(false);
    }
  }

  async function addReply(rootId: string, content: string): Promise<boolean> {
    try {
      await createComment({
        postId: postId as Id<"posts">,
        content,
        parentId: rootId as Id<"comments">,
      });
      return true;
    } catch (e) {
      toast(errorMessage(e), "error");
      return false;
    }
  }

  function onDelete(id: string) {
    deleteComment({ commentId: id as Id<"comments"> }).then(
      () => toast("Comment deleted", "success"),
      (e) => toast(errorMessage(e), "error")
    );
  }

  return (
    <section aria-label="Comments" className="border-t border-border">
      <form
        action={submitTopLevel}
        className="flex items-start gap-3 border-b border-border py-4"
      >
        <Avatar src={currentUser.avatar_url} alt={currentUser.username} size="sm" />
        <div className="flex min-w-0 flex-1 items-end gap-2 rounded-[var(--radius-lg)] border border-border bg-surface py-1 pl-3 pr-1 shadow-xs transition-[border-color,box-shadow] focus-within:border-border-strong focus-within:shadow-sm">
          <div className="min-w-0 flex-1">
            <MentionTextarea
              ref={taRef}
              value={value}
              onChange={(v) => {
                setValue(v.slice(0, 1000));
                grow();
              }}
              onInput={grow}
              onKeyDown={(e) => {
                if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
                  e.preventDefault();
                  submitTopLevel();
                }
              }}
              placeholder="Add a comment"
              rows={1}
              maxLength={1000}
              className="block min-h-8 w-full resize-none bg-transparent py-1 text-base leading-relaxed text-foreground placeholder:text-subtle sm:text-[15px] focus:outline-none"
            />
          </div>
          <Button type="submit" size="sm" loading={loading} disabled={!value.trim()}>
            Reply
          </Button>
        </div>
      </form>

      {list.firstLoad ? (
        <RowSkeleton count={3} />
      ) : roots.length === 0 ? (
        <EmptyState
          icon={<CommentIcon />}
          title="No comments yet"
          description="Start the conversation."
        />
      ) : (
        <ul className="divide-y divide-border">
          {roots.map((root) => (
            <li key={root.id} className="py-1">
              <CommentThread
                root={root}
                replies={repliesByRoot.get(root.id) ?? []}
                currentUser={currentUser}
                canModerate={!!canModerate}
                onDelete={onDelete}
                onReply={addReply}
              />
            </li>
          ))}
        </ul>
      )}

      {!list.firstLoad && !list.done && (
        <div className="flex justify-center border-t border-border py-4">
          <Button
            variant="ghost"
            size="sm"
            loading={list.loading}
            onClick={list.loadMore}
          >
            Show more comments
          </Button>
        </div>
      )}
    </section>
  );
}

function CommentThread({
  root,
  replies,
  currentUser,
  canModerate,
  onDelete,
  onReply,
}: {
  root: CommentWithAuthor;
  replies: CommentWithAuthor[];
  currentUser: Profile;
  canModerate: boolean;
  onDelete: (id: string) => void;
  onReply: (rootId: string, content: string) => Promise<boolean>;
}) {
  const [replyOpen, setReplyOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const replyRef = useRef<HTMLTextAreaElement>(null);
  const sendingRef = useRef(false);

  function openReply(username: string) {
    setDraft(username === currentUser.username ? "" : `@${username} `);
    setReplyOpen(true);
    requestAnimationFrame(() => {
      const el = replyRef.current;
      if (el) {
        el.focus();
        const len = el.value.length;
        el.setSelectionRange(len, len);
      }
    });
  }

  async function sendReply() {
    const content = draft.trim();
    // Ref guard: Ctrl/Cmd+Enter can fire again before React re-renders.
    if (!content || sendingRef.current) return;
    sendingRef.current = true;
    setSending(true);
    const ok = await onReply(root.id, content);
    sendingRef.current = false;
    setSending(false);
    if (ok) {
      setDraft("");
      setReplyOpen(false);
    }
  }

  return (
    <div>
      <CommentRow
        comment={root}
        canDelete={root.author_id === currentUser.id || canModerate}
        canEdit={root.author_id === currentUser.id}
        onDelete={() => onDelete(root.id)}
        onReply={() => openReply(root.author.username)}
      />

      {(replies.length > 0 || replyOpen) && (
        <div className="ml-[18px] border-l border-border pl-[30px]">
          {replies.map((reply) => (
            <CommentRow
              key={reply.id}
              comment={reply}
              canDelete={reply.author_id === currentUser.id || canModerate}
              canEdit={reply.author_id === currentUser.id}
              onDelete={() => onDelete(reply.id)}
              onReply={() => openReply(reply.author.username)}
              compact
            />
          ))}

          {replyOpen && (
            <div className="mb-3 flex items-end gap-2 rounded-[var(--radius-lg)] border border-border bg-surface py-1 pl-2 pr-1 shadow-xs focus-within:border-border-strong">
              <Avatar
                src={currentUser.avatar_url}
                alt={currentUser.username}
                size="xs"
                className="mb-1.5"
              />
              <div className="min-w-0 flex-1">
              <MentionTextarea
                ref={replyRef}
                value={draft}
                onChange={(v) => setDraft(v.slice(0, 1000))}
                onKeyDown={(e) => {
                  if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
                    e.preventDefault();
                    sendReply();
                  }
                  if (e.key === "Escape") setReplyOpen(false);
                }}
                placeholder="Write a reply"
                rows={1}
                maxLength={1000}
                autoFocus
                className="block min-h-8 w-full resize-none bg-transparent py-1 text-base leading-relaxed text-foreground placeholder:text-subtle sm:text-sm focus:outline-none"
              />
              </div>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setReplyOpen(false)}
                disabled={sending}
              >
                Cancel
              </Button>
              <Button
                size="sm"
                onClick={sendReply}
                loading={sending}
                disabled={!draft.trim()}
              >
                Reply
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function CommentRow({
  comment,
  canDelete,
  canEdit,
  onDelete,
  onReply,
  compact,
}: {
  comment: CommentWithAuthor;
  canDelete: boolean;
  canEdit: boolean;
  onDelete: () => void;
  onReply: () => void;
  compact?: boolean;
}) {
  const { toast } = useToast();
  const editComment = useMutation(api.comments.edit);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(comment.content);
  const [saving, setSaving] = useState(false);

  async function save() {
    const trimmed = draft.trim();
    if (!trimmed) return;
    setSaving(true);
    try {
      await editComment({ commentId: comment.id as Id<"comments">, content: trimmed });
      setEditing(false);
    } catch (e) {
      toast(errorMessage(e), "error");
    } finally {
      setSaving(false);
    }
  }

  const avatarSize = compact ? "xs" : "sm";
  const profileHref = `/profile/${comment.author.username}`;

  return (
    <div className="group flex gap-3 py-3">
      <Link href={profileHref} className="shrink-0" aria-label={comment.author.username}>
        <Avatar
          src={comment.author.avatar_url}
          alt={comment.author.username}
          size={avatarSize}
          className={compact ? "mt-0.5" : undefined}
        />
      </Link>
      <div className="min-w-0 flex-1">
        <div className="flex h-6 items-center gap-1.5">
          <Link
            href={profileHref}
            className="truncate text-sm font-semibold text-foreground hover:underline hover:decoration-1 hover:underline-offset-2"
          >
            {comment.author.username}
          </Link>
          <span aria-hidden className="text-[13px] text-subtle">·</span>
          <time dateTime={comment.created_at} className="shrink-0 text-[13px] tabular-nums text-subtle">
            {formatRelative(comment.created_at)}
          </time>
          {(canDelete || canEdit) && !editing && (
            <Menu>
              <MenuTrigger asChild>
                <IconButton
                  label="Comment options"
                  size="sm"
                  className="-my-1 -mr-1.5 ml-auto text-subtle opacity-100 transition-opacity focus-visible:opacity-100 data-[state=open]:opacity-100 md:opacity-0 md:group-hover:opacity-100"
                >
                  <MoreIcon size={17} />
                </IconButton>
              </MenuTrigger>
              <MenuContent className="min-w-[10rem]">
                {canEdit && (
                  <MenuItem
                    icon={<EditIcon size={16} />}
                    onSelect={() => {
                      setEditing(true);
                      setDraft(comment.content);
                    }}
                  >
                    Edit
                  </MenuItem>
                )}
                <MenuItem destructive icon={<TrashIcon size={16} />} onSelect={onDelete}>
                  Delete
                </MenuItem>
              </MenuContent>
            </Menu>
          )}
        </div>

        {editing ? (
          <div className="mt-1.5 space-y-2">
            <MentionTextarea
              autoFocus
              value={draft}
              maxLength={1000}
              onChange={(v) => setDraft(v)}
              rows={2}
              className={cn(fieldClassName, "resize-none px-3 py-2 text-sm leading-relaxed")}
            />
            <div className="flex justify-end gap-2">
              <Button size="sm" variant="ghost" onClick={() => setEditing(false)} disabled={saving}>
                Cancel
              </Button>
              <Button size="sm" loading={saving} onClick={save}>
                Save
              </Button>
            </div>
          </div>
        ) : (
          <>
            <RichText
              text={comment.content}
              className="mt-0.5 text-[15px] leading-[1.55]"
            />
            <button
              type="button"
              onClick={onReply}
              className="-ml-1.5 mt-1 h-7 rounded-full px-1.5 text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Reply
            </button>
          </>
        )}
      </div>
    </div>
  );
}
