"use client";

import { Button } from "@/components/ui/button";
import { Wordmark } from "@/components/ui/logo";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center px-6 text-center">
      <Wordmark size="lg" />
      <h1 className="mt-8 text-2xl font-semibold tracking-[-0.025em] text-foreground">
        Something went wrong
      </h1>
      <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-muted-foreground">
        An unexpected error occurred. Try again, and if it keeps happening, come
        back in a moment.
      </p>
      <Button onClick={reset} className="mt-8">
        Try again
      </Button>
    </div>
  );
}
