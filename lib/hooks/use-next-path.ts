"use client";

import { useSyncExternalStore } from "react";

const FALLBACK = "/home";

/**
 * Only same-origin paths are allowed ("/x", never "//evil.com" or "/\evil.com"),
 * so `?next=` can't be used as an open redirect.
 */
export function safeNextPath(raw: string | null | undefined): string {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//") || raw.startsWith("/\\")) {
    return FALLBACK;
  }
  return raw;
}

const noop = () => () => {};

/**
 * Where to send the user after they log in or sign up: the `?next=` path that
 * proxy.ts adds when it bounces a signed-out visitor (e.g. an invite link), or
 * /home. Reads the URL directly so the auth pages don't need a Suspense
 * boundary for useSearchParams.
 */
export function useNextPath(): string {
  return useSyncExternalStore(
    noop,
    () => safeNextPath(new URLSearchParams(window.location.search).get("next")),
    () => FALLBACK
  );
}

/** Appends `?next=` to an auth link when there's somewhere to come back to. */
export function withNext(href: string, next: string): string {
  return next === FALLBACK ? href : `${href}?next=${encodeURIComponent(next)}`;
}
