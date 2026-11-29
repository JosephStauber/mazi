"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { Select } from "@/components/ui/select";

interface CommunityFeedFilterProps {
  /** Communities the user is a member of (for the filter dropdown). */
  memberCommunities: { id: string; name: string }[];
}

export function CommunityFeedFilter({
  memberCommunities,
}: CommunityFeedFilterProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const selected = searchParams.get("community") ?? "";

  if (memberCommunities.length === 0) return null;
  /* One membership: same feed for "all" vs that community — hide selector. */
  if (memberCommunities.length === 1) return null;

  function onChange(communityId: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (communityId) {
      params.set("community", communityId);
    } else {
      params.delete("community");
    }
    const q = params.toString();
    router.push(q ? `${pathname}?${q}` : pathname);
  }

  return (
    <Select
      variant="pill"
      aria-label="Filter community feed"
      value={selected}
      onValueChange={onChange}
      options={[
        { value: "", label: "All my communities" },
        ...memberCommunities.map((c) => ({ value: c.id, label: c.name })),
      ]}
    />
  );
}
