import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { api } from "@/convex/_generated/api";
import { fetchAuthQuery } from "@/lib/auth-server";
import { ReserveFlow } from "@/components/reserve/reserve-flow";

export const metadata: Metadata = {
  title: "Reserve your username — Mazi",
  description:
    "Mazi is opening soon: a private social network for friends and family, with no ads and your data never shared or sold. Reserve your username before it's taken.",
};

export default async function ReservePage({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string }>;
}) {
  // Logged-in users don't belong in the funnel — send them where they go.
  const profile = await fetchAuthQuery(api.profiles.me);
  if (profile) {
    redirect(profile.access_level === "reserved" ? "/welcome" : "/home");
  }

  const { ref } = await searchParams;
  return <ReserveFlow referredBy={ref} />;
}
