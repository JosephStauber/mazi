"use client";

import { ReactNode } from "react";
import { Select as S } from "radix-ui";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { CheckIcon } from "@/components/ui/icon";
import { FieldLabel, fieldClassName } from "@/components/ui/input";

export interface SelectOption {
  value: string;
  label: string;
  description?: string;
  icon?: ReactNode;
}

// Radix Select forbids an empty-string item value; map "" to a sentinel.
const EMPTY = "__none__";
const toRadix = (v: string) => (v === "" ? EMPTY : v);
const fromRadix = (v: string) => (v === EMPTY ? "" : v);

/**
 * Styled select on Radix. Pass `name` to submit it with a form (Radix renders
 * a hidden native select). `variant="pill"` is the compact toolbar form.
 */
export function Select({
  value,
  defaultValue,
  onValueChange,
  options,
  name,
  label,
  id,
  placeholder,
  variant = "field",
  className,
  "aria-label": ariaLabel,
}: {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  options: SelectOption[];
  name?: string;
  label?: string;
  id?: string;
  placeholder?: string;
  variant?: "field" | "pill";
  className?: string;
  "aria-label"?: string;
}) {
  const trigger = (
    <S.Trigger
      id={id}
      aria-label={ariaLabel ?? label}
      className={cn(
        "group inline-flex items-center justify-between gap-2 text-left outline-none",
        variant === "field"
          ? cn(fieldClassName, "h-10 px-3")
          : "h-8 rounded-full border border-border bg-surface px-3 text-[13px] font-medium text-foreground shadow-xs transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-[state=open]:bg-muted",
        className
      )}
    >
      <span className="truncate">
        <S.Value placeholder={placeholder} />
      </span>
      <S.Icon className="shrink-0 text-subtle transition-transform group-data-[state=open]:rotate-180">
        <ChevronDown size={15} strokeWidth={2} aria-hidden />
      </S.Icon>
    </S.Trigger>
  );

  return (
    <S.Root
      name={name}
      value={value === undefined ? undefined : toRadix(value)}
      defaultValue={defaultValue === undefined ? undefined : toRadix(defaultValue)}
      onValueChange={(v) => onValueChange?.(fromRadix(v))}
    >
      {label ? (
        <div className="space-y-1.5">
          <FieldLabel htmlFor={id}>{label}</FieldLabel>
          {trigger}
        </div>
      ) : (
        trigger
      )}
      <S.Portal>
        <S.Content
          position="popper"
          sideOffset={6}
          collisionPadding={8}
          className="z-[110] max-h-[min(var(--radix-select-content-available-height),20rem)] min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface p-1 text-foreground shadow-lg data-[state=open]:animate-[menu-in_140ms_var(--ease-out)]"
        >
          <S.Viewport>
            {options.map((o) => (
              <S.Item
                key={o.value}
                value={toRadix(o.value)}
                className="relative flex min-h-9 cursor-default select-none items-center gap-2.5 rounded-[var(--radius-sm)] py-1.5 pl-2.5 pr-8 text-sm outline-none data-[highlighted]:bg-muted"
              >
                {o.icon && <span className="text-muted-foreground">{o.icon}</span>}
                <div className="min-w-0">
                  <S.ItemText>{o.label}</S.ItemText>
                  {o.description && (
                    <p className="text-xs text-muted-foreground">{o.description}</p>
                  )}
                </div>
                <S.ItemIndicator className="absolute right-2.5 flex items-center">
                  <CheckIcon size={15} />
                </S.ItemIndicator>
              </S.Item>
            ))}
          </S.Viewport>
        </S.Content>
      </S.Portal>
    </S.Root>
  );
}
