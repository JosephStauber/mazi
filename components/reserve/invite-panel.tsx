"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Mail } from "lucide-react";
import { buttonClassName } from "@/components/ui/button";
import { CheckIcon } from "@/components/ui/icon";
import { PRICING } from "@/lib/reserve/config";
import { useOrigin } from "@/lib/hooks/use-origin";
import { CopyField } from "./copy-field";

/** Post-reservation: confirmation + referral link (the "earn free weeks" loop). */
export function InvitePanel({
  username,
  referralCode,
  needsEmailConfirmation,
}: {
  username: string;
  referralCode: string | null;
  needsEmailConfirmation: boolean;
}) {
  const origin = useOrigin();
  const link = referralCode ? `${origin}/reserve?ref=${referralCode}` : "";

  return (
    <div className="space-y-7 text-center">
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 420, damping: 26 }}
        className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-foreground text-background"
      >
        {needsEmailConfirmation ? <Mail size={20} aria-hidden /> : <CheckIcon size={22} strokeWidth={2.5} />}
      </motion.div>

      <div>
        <h2 className="text-[28px] font-semibold tracking-[-0.03em] text-foreground">
          {needsEmailConfirmation ? "Check your inbox" : `@${username} is reserved`}
        </h2>
        <p className="mx-auto mt-2.5 max-w-sm text-pretty text-[15px] leading-relaxed text-muted-foreground">
          {needsEmailConfirmation ? (
            <>
              Open the link we sent to confirm your email and hold{" "}
              <span className="font-medium text-foreground">@{username}</span>. Your
              invite link will be waiting once you&rsquo;re in.
            </>
          ) : (
            "You're on the list. We'll email you the moment Mazi opens."
          )}
        </p>
      </div>

      {referralCode && (
        <div className="rounded-[var(--radius-lg)] border border-border bg-surface p-4 text-left shadow-xs">
          <p className="text-sm font-medium text-foreground">Bring your people</p>
          <p className="mt-0.5 text-[13px] text-muted-foreground">{PRICING.referral}</p>
          <div className="mt-3">
            <CopyField value={link} label="Referral link" />
          </div>
        </div>
      )}

      {!needsEmailConfirmation && (
        <Link
          href="/welcome"
          className={buttonClassName({ variant: "outline", size: "lg", fullWidth: true })}
        >
          Set up your profile
        </Link>
      )}
    </div>
  );
}
