"use client";

import { useSyncExternalStore } from "react";

const MINUTE = 60_000;

function subscribe(onChange: () => void) {
  const id = setInterval(onChange, MINUTE / 2);
  return () => clearInterval(id);
}

// Rounded to the minute so the snapshot is stable between ticks.
const getSnapshot = () => Math.floor(Date.now() / MINUTE) * MINUTE;
const getServerSnapshot = () => null;

/**
 * The current time (to the minute) in the viewer's timezone, or `null` during
 * server render and hydration. Anything worded by the clock ("Good evening",
 * "Today") waits for the client so the server's timezone never leaks into it
 * and hydration doesn't mismatch.
 */
export function useClock(): Date | null {
  const t = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return t === null ? null : new Date(t);
}
