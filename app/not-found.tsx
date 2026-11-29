import Link from "next/link";
import { Wordmark } from "@/components/ui/logo";
import { buttonClassName } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center px-6 text-center">
      <Wordmark size="lg" />
      <p className="mt-8 text-[13px] font-medium tabular-nums text-subtle">404</p>
      <h1 className="mt-2 text-2xl font-semibold tracking-[-0.025em] text-foreground">
        This page doesn&apos;t exist
      </h1>
      <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-muted-foreground">
        The link may be broken, or the page may have been removed.
      </p>
      <Link href="/home" className={buttonClassName({ className: "mt-8" })}>
        Go home
      </Link>
    </div>
  );
}
