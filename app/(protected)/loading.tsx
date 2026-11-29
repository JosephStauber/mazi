import { FeedSkeleton, Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div>
      <div className="-mx-4 flex h-14 items-center border-b border-border px-4 sm:-mx-6 sm:px-6">
        <Skeleton className="h-4 w-24" />
      </div>
      <FeedSkeleton count={5} />
    </div>
  );
}
