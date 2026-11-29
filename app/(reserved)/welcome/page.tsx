"use client";

import Link from "next/link";
import { useQuery } from "convex/react";
import { ChevronRight } from "lucide-react";
import { api } from "@/convex/_generated/api";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { LoadingBlock } from "@/components/ui/spinner";
import { ReferralShare } from "@/components/reserve/referral-share";

export default function WelcomePage() {
  const profile = useQuery(api.profiles.me);
  const reservation = useQuery(api.reservations.mine);

  if (!profile) return <LoadingBlock />;

  return (
    <div className="space-y-8 pt-4">
      <div>
        <Badge variant="outline">Reserved</Badge>
        <h1 className="mt-4 text-[28px] font-semibold leading-tight tracking-[-0.03em] text-foreground">
          You&rsquo;re in, @{profile.username}.
        </h1>
        <p className="mt-2 text-pretty text-[15px] leading-relaxed text-muted-foreground">
          Mazi is still in private testing. We&rsquo;ll email you the moment your
          spot opens.
        </p>
      </div>

      {reservation && (
        <ReferralShare
          referralCode={reservation.referral_code}
          count={reservation.referral_count}
        />
      )}

      <Link
        href="/welcome/profile"
        className="group flex items-center gap-3.5 rounded-[var(--radius-lg)] border border-border bg-surface p-4 shadow-xs transition-[border-color,box-shadow] hover:border-border-strong hover:shadow-sm"
      >
        <Avatar src={profile.avatar_url} alt={profile.username} size="md" />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-foreground">Set up your profile</p>
          <p className="mt-0.5 text-[13px] text-muted-foreground">
            Add a photo and bio so it&rsquo;s ready the day you get in.
          </p>
        </div>
        <ChevronRight
          size={18}
          className="shrink-0 text-subtle transition-transform group-hover:translate-x-0.5"
          aria-hidden
        />
      </Link>
    </div>
  );
}
