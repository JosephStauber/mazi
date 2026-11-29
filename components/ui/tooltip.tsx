"use client";

import { ReactNode } from "react";
import { Tooltip as T } from "radix-ui";
import { cn } from "@/lib/utils/cn";

/** Small label on hover/focus. The trigger child must accept a ref. */
export function Tooltip({
  content,
  children,
  side = "top",
  disabled,
  className,
}: {
  content: ReactNode;
  children: ReactNode;
  side?: "top" | "right" | "bottom" | "left";
  disabled?: boolean;
  /** Extra classes for the bubble, e.g. `xl:hidden` when a label is visible. */
  className?: string;
}) {
  if (disabled) return <>{children}</>;
  return (
    <T.Root>
      <T.Trigger asChild>{children}</T.Trigger>
      <T.Portal>
        <T.Content
          side={side}
          sideOffset={8}
          collisionPadding={8}
          className={cn("z-[95] select-none rounded-[var(--radius-sm)] bg-foreground px-2 py-1 text-xs font-medium text-background shadow-md data-[state=delayed-open]:animate-[menu-in_120ms_var(--ease-out)]", className)}
        >
          {content}
        </T.Content>
      </T.Portal>
    </T.Root>
  );
}
