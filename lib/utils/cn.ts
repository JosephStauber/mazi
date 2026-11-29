import { twMerge } from "tailwind-merge";

type ClassValue = string | number | null | false | undefined;

/**
 * Join class names and resolve Tailwind conflicts, so a `className` override
 * (e.g. `h-12` passed to a component whose base is `h-10`) always wins.
 */
export function cn(...values: ClassValue[]): string {
  return twMerge(values.filter(Boolean).join(" "));
}
