"use client";

import { Switch as S } from "radix-ui";
import { cn } from "@/lib/utils/cn";

export function Switch({
  checked,
  onCheckedChange,
  disabled,
  id,
  "aria-label": ariaLabel,
  className,
}: {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
  id?: string;
  "aria-label"?: string;
  className?: string;
}) {
  return (
    <S.Root
      id={id}
      checked={checked}
      onCheckedChange={onCheckedChange}
      disabled={disabled}
      aria-label={ariaLabel}
      className={cn(
        "relative inline-flex h-[22px] w-[38px] shrink-0 cursor-pointer items-center rounded-full p-[2px] transition-colors duration-200",
        "bg-border-strong data-[state=checked]:bg-foreground",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
    >
      <S.Thumb className="block h-[18px] w-[18px] rounded-full bg-background shadow-sm transition-transform duration-200 ease-[var(--ease-out)] data-[state=checked]:translate-x-4" />
    </S.Root>
  );
}
