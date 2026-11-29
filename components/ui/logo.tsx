import { cn } from "@/lib/utils/cn";

/**
 * Compact mark: "m." set in Fraunces with the vermillion dot. Used where the
 * full wordmark doesn't fit (collapsed sidebar, mobile header, auth screens).
 * `size` is the font size in px.
 */
export function Logomark({ size = 28, className }: { size?: number; className?: string }) {
  return (
    <span
      aria-hidden
      style={{ fontSize: size }}
      className={cn("brand relative inline-block shrink-0 text-foreground", className)}
    >
      m
      {/* The dot hangs outside the box so the "m" itself is what gets centred. */}
      <span className="brand-dot absolute left-full">.</span>
    </span>
  );
}

/** The "mazi." wordmark. */
export function Wordmark({
  size = "md",
  className,
}: {
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const fontSize = { sm: 20, md: 26, lg: 34 }[size];
  return (
    <span style={{ fontSize }} className={cn("brand inline-block text-foreground", className)}>
      mazi<span className="brand-dot">.</span>
    </span>
  );
}
