"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Button } from "@/components/ui/button";

const STORAGE_KEY = "mazi_cookie_ack";

// The acknowledgement flag lives in localStorage; reading it via
// useSyncExternalStore keeps it out of an effect (avoids
// react-hooks/set-state-in-effect) and defaults to hidden on the server.
const noopSubscribe = () => () => {};

/**
 * Non-blocking disclosure. We only set strictly-necessary cookies, so consent
 * isn't legally required — this simply informs the user, per ePrivacy
 * transparency expectations, and remembers the dismissal on their device.
 */
export function CookieNotice() {
  const acked = useSyncExternalStore(
    noopSubscribe,
    () => {
      try {
        return !!localStorage.getItem(STORAGE_KEY);
      } catch {
        return true;
      }
    },
    () => true
  );
  const [dismissed, setDismissed] = useState(false);
  const show = !acked && !dismissed;

  function dismiss() {
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* ignore */
    }
    setDismissed(true);
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          role="region"
          aria-label="Cookie notice"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-3 bottom-[calc(4.25rem+env(safe-area-inset-bottom))] z-[60] mx-auto flex max-w-md items-center gap-4 rounded-[var(--radius-lg)] border border-border bg-surface py-3 pl-4 pr-3 shadow-lg sm:inset-x-auto sm:bottom-4 sm:left-4 md:bottom-4"
        >
          <p className="flex-1 text-[13px] leading-snug text-muted-foreground">
            Mazi uses only essential cookies to keep you signed in.{" "}
            <Link
              href="/legal/cookies"
              className="font-medium text-foreground underline decoration-border-strong underline-offset-2 hover:decoration-foreground"
            >
              Details
            </Link>
          </p>
          <Button size="sm" onClick={dismiss}>
            OK
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
