"use client";

import { ReactNode } from "react";
import { DropdownMenu } from "radix-ui";
import { cn } from "@/lib/utils/cn";
import { CheckIcon } from "@/components/ui/icon";

/**
 * Menu primitives on Radix DropdownMenu: keyboard navigation, typeahead,
 * focus return, outside-click/Esc — no hand-rolled listeners.
 */
export const Menu = DropdownMenu.Root;
export const MenuTrigger = DropdownMenu.Trigger;
export const MenuSub = DropdownMenu.Sub;
export const MenuRadioGroup = DropdownMenu.RadioGroup;

const surface =
  "z-[90] min-w-[12rem] overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface p-1 text-foreground shadow-lg " +
  "origin-[var(--radix-dropdown-menu-content-transform-origin)] " +
  "data-[state=open]:animate-[menu-in_140ms_var(--ease-out)] data-[state=closed]:animate-[menu-out_100ms_ease-in]";

const itemBase =
  "relative flex h-9 cursor-default select-none items-center gap-2.5 rounded-[var(--radius-sm)] px-2.5 text-sm outline-none " +
  "transition-colors data-[highlighted]:bg-muted data-[disabled]:pointer-events-none data-[disabled]:opacity-50 " +
  "[&_svg]:shrink-0 [&_svg]:text-muted-foreground";

export function MenuContent({
  children,
  align = "end",
  sideOffset = 6,
  className,
}: {
  children: ReactNode;
  align?: "start" | "center" | "end";
  sideOffset?: number;
  className?: string;
}) {
  return (
    <DropdownMenu.Portal>
      <DropdownMenu.Content
        align={align}
        sideOffset={sideOffset}
        collisionPadding={8}
        className={cn(surface, className)}
      >
        {children}
      </DropdownMenu.Content>
    </DropdownMenu.Portal>
  );
}

export function MenuItem({
  children,
  icon,
  onSelect,
  destructive,
  disabled,
  asChild,
  shortcut,
}: {
  children: ReactNode;
  icon?: ReactNode;
  onSelect?: (e: Event) => void;
  destructive?: boolean;
  disabled?: boolean;
  asChild?: boolean;
  shortcut?: string;
}) {
  return (
    <DropdownMenu.Item
      onSelect={onSelect}
      disabled={disabled}
      asChild={asChild}
      className={cn(
        itemBase,
        destructive && "text-danger data-[highlighted]:bg-danger/8 [&_svg]:text-danger"
      )}
    >
      {asChild ? (
        children
      ) : (
        <>
          {icon}
          <span className="flex-1 truncate">{children}</span>
          {shortcut && <span className="text-xs text-subtle">{shortcut}</span>}
        </>
      )}
    </DropdownMenu.Item>
  );
}

export function MenuRadioItem({ value, children, icon }: { value: string; children: ReactNode; icon?: ReactNode }) {
  return (
    <DropdownMenu.RadioItem value={value} className={cn(itemBase, "pr-8")}>
      {icon}
      <span className="flex-1">{children}</span>
      <DropdownMenu.ItemIndicator className="absolute right-2.5 flex items-center">
        <CheckIcon size={15} className="!text-foreground" />
      </DropdownMenu.ItemIndicator>
    </DropdownMenu.RadioItem>
  );
}

export function MenuLabel({ children }: { children: ReactNode }) {
  return (
    <DropdownMenu.Label className="px-2.5 pb-1 pt-1.5 text-xs font-medium text-subtle">
      {children}
    </DropdownMenu.Label>
  );
}

export function MenuSeparator() {
  return <DropdownMenu.Separator className="-mx-1 my-1 h-px bg-border" />;
}

export function MenuSubTrigger({ children, icon }: { children: ReactNode; icon?: ReactNode }) {
  return (
    <DropdownMenu.SubTrigger className={cn(itemBase, "data-[state=open]:bg-muted")}>
      {icon}
      <span className="flex-1">{children}</span>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
        <path d="m9 18 6-6-6-6" />
      </svg>
    </DropdownMenu.SubTrigger>
  );
}

export function MenuSubContent({ children }: { children: ReactNode }) {
  return (
    <DropdownMenu.Portal>
      <DropdownMenu.SubContent sideOffset={6} collisionPadding={8} className={cn(surface, "min-w-[10rem]")}>
        {children}
      </DropdownMenu.SubContent>
    </DropdownMenu.Portal>
  );
}
