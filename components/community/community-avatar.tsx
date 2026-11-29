import { cn } from "@/lib/utils/cn";
import { hueFromString } from "@/lib/utils/hue";

const SIZES = {
  sm: "h-10 w-10 rounded-[10px] text-[13px]",
  md: "h-12 w-12 rounded-[12px] text-[15px]",
  lg: "h-16 w-16 rounded-[16px] text-xl",
};

// Appended outside cn(): tailwind-merge can't tell an arbitrary oklch() text
// colour from a font size.
const TINT =
  "bg-[oklch(0.94_0.03_var(--cm-h))] text-[oklch(0.4_0.07_var(--cm-h))] " +
  "dark:bg-[oklch(0.28_0.04_var(--cm-h))] dark:text-[oklch(0.86_0.06_var(--cm-h))]";

function initials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "?";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

/** Rounded-square monogram that gives each community its own identity. */
export function CommunityAvatar({
  name,
  size = "sm",
  className,
}: {
  name: string;
  size?: keyof typeof SIZES;
  className?: string;
}) {
  return (
    <div
      aria-hidden
      style={{ "--cm-h": hueFromString(name) } as React.CSSProperties}
      className={`${cn(
        "flex shrink-0 items-center justify-center font-semibold tracking-[-0.02em] outline outline-1 -outline-offset-1 outline-foreground/[0.06]",
        SIZES[size],
        className
      )} ${TINT}`}
    >
      {initials(name)}
    </div>
  );
}
