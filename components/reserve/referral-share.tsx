"use client";

import { PRICING } from "@/lib/reserve/config";
import { useOrigin } from "@/lib/hooks/use-origin";
import { CopyField } from "./copy-field";

/** Referral link + live count (one free week earned per friend who joins). */
export function ReferralShare({
  referralCode,
  count,
}: {
  referralCode: string;
  count: number;
}) {
  const origin = useOrigin();
  const link = `${origin}/reserve?ref=${referralCode}`;

  return (
    <section className="rounded-[var(--radius-lg)] border border-border bg-surface shadow-xs">
      <div className="p-4">
        <h2 className="text-sm font-medium text-foreground">Invite friends, earn free weeks</h2>
        <p className="mt-0.5 text-[13px] leading-snug text-muted-foreground">{PRICING.referral}</p>
        <div className="mt-3.5">
          <CopyField value={link} label="Referral link" />
        </div>
      </div>
      <dl className="grid grid-cols-2 divide-x divide-border border-t border-border">
        <div className="px-4 py-3">
          <dt className="text-[13px] text-muted-foreground">Friends joined</dt>
          <dd className="mt-0.5 text-xl font-semibold tabular-nums text-foreground">{count}</dd>
        </div>
        <div className="px-4 py-3">
          <dt className="text-[13px] text-muted-foreground">Free weeks earned</dt>
          <dd className="mt-0.5 text-xl font-semibold tabular-nums text-foreground">{count}</dd>
        </div>
      </dl>
    </section>
  );
}
