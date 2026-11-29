"use client";

import { ReactNode, useId } from "react";
import { Checkbox as C } from "radix-ui";
import { CheckIcon } from "@/components/ui/icon";
import { cn } from "@/lib/utils/cn";

/** Checkbox with an inline label (Radix: keyboard + a11y state). */
export function Checkbox({
  checked,
  onCheckedChange,
  children,
  className,
}: {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  children: ReactNode;
  className?: string;
}) {
  const id = useId();
  return (
    <div className={cn("flex items-start gap-3", className)}>
      <C.Root
        id={id}
        checked={checked}
        onCheckedChange={(v) => onCheckedChange(v === true)}
        className={cn(
          "mt-[1px] flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[5px] border border-border-strong bg-surface shadow-xs transition-colors",
          "data-[state=checked]:border-foreground data-[state=checked]:bg-foreground data-[state=checked]:text-background",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        )}
      >
        <C.Indicator>
          <CheckIcon size={12} strokeWidth={3} />
        </C.Indicator>
      </C.Root>
      <label htmlFor={id} className="cursor-pointer text-[13px] leading-relaxed text-muted-foreground">
        {children}
      </label>
    </div>
  );
}
