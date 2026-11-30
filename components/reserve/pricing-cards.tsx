"use client";

import { Gift } from "lucide-react";
import { PRICING } from "@/lib/reserve/config";

/** Mazi's single paid plan: free during testing + the referral promise. */
export function PricingCards() {
  const { plan } = PRICING;
  return (
    <div className="space-y-3">
      <div className="rounded-[var(--radius-lg)] border border-border bg-surface p-5 shadow-sm">
        <span className="text-[15px] font-semibold text-foreground">{plan.name}</span>
        <div className="mt-4 flex items-baseline gap-1.5">
          <span className="text-4xl font-semibold tabular-nums tracking-[-0.04em] text-foreground">
            {plan.price}
          </span>
          <span className="text-sm text-muted-foreground">{plan.cadence}</span>
        </div>
      </div>

      <div className="flex items-start gap-3 rounded-[var(--radius-lg)] border border-border bg-surface-2 px-4 py-3.5 text-sm text-muted-foreground">
        <Gift size={16} className="mt-0.5 shrink-0 text-foreground" aria-hidden />
        <span>{PRICING.referral}</span>
      </div>
    </div>
  );
}
