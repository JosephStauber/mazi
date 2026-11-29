import Image from "next/image";
import { cn } from "@/lib/utils/cn";
import { hueFromString } from "@/lib/utils/hue";

interface AvatarProps {
  src?: string | null;
  alt: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  className?: string;
  ring?: boolean;
}

const sizeMap = {
  xs: { container: "h-6 w-6", text: "text-[10px]", px: 24 },
  sm: { container: "h-9 w-9", text: "text-[13px]", px: 36 },
  md: { container: "h-10 w-10", text: "text-sm", px: 40 },
  lg: { container: "h-20 w-20", text: "text-2xl", px: 80 },
  xl: { container: "h-[88px] w-[88px]", text: "text-3xl", px: 88 },
};

/**
 * Deterministic soft tint per username so fallbacks aren't all identical —
 * low-chroma OKLCH so no hue shouts.
 */
const TINT =
  "bg-[oklch(0.93_0.03_var(--av-h))] text-[oklch(0.42_0.06_var(--av-h))] " +
  "dark:bg-[oklch(0.3_0.035_var(--av-h))] dark:text-[oklch(0.85_0.05_var(--av-h))]";

export function Avatar({ src, alt, size = "md", className, ring }: AvatarProps) {
  const s = sizeMap[size];
  const base = cn(
    s.container,
    "shrink-0 rounded-full",
    // Hairline inner edge keeps photos crisp on any background.
    "outline outline-1 -outline-offset-1 outline-foreground/[0.06]",
    ring && "ring-2 ring-background",
    className
  );

  if (src) {
    return (
      <Image
        src={src}
        alt={alt}
        width={s.px}
        height={s.px}
        className={cn(base, "object-cover")}
      />
    );
  }

  const initial = alt?.[0]?.toUpperCase() || "?";

  return (
    <div
      role="img"
      aria-label={alt}
      style={{ "--av-h": hueFromString(alt || "?") } as React.CSSProperties}
      // Tint classes are appended outside cn(): tailwind-merge can't tell an
      // arbitrary oklch() text colour from a font size and would drop one.
      className={`${cn(base, s.text, "flex items-center justify-center font-semibold")} ${TINT}`}
    >
      {initial}
    </div>
  );
}
