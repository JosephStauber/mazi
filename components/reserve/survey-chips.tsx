"use client";

import { cn } from "@/lib/utils/cn";
import { CheckIcon } from "@/components/ui/icon";
import { SURVEY_OPTIONS } from "@/lib/reserve/config";

/** Multi-select "what bothers you about social media" options. */
export function SurveyChips({
  selected,
  onToggle,
}: {
  selected: string[];
  onToggle: (id: string) => void;
}) {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {SURVEY_OPTIONS.map((opt) => {
        const active = selected.includes(opt.id);
        return (
          <button
            key={opt.id}
            type="button"
            aria-pressed={active}
            onClick={() => onToggle(opt.id)}
            className={cn(
              "flex items-start gap-3 rounded-[var(--radius-md)] border px-3.5 py-3 text-left transition-[border-color,background-color,box-shadow] duration-150",
              active
                ? "border-foreground bg-surface shadow-[0_0_0_1px_var(--foreground)]"
                : "border-border bg-surface shadow-xs hover:border-border-strong"
            )}
          >
            <span
              aria-hidden
              className={cn(
                "mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[5px] border transition-colors",
                active
                  ? "border-foreground bg-foreground text-background"
                  : "border-border-strong text-transparent"
              )}
            >
              <CheckIcon size={12} strokeWidth={3} />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-medium text-foreground">{opt.label}</span>
              <span className="mt-0.5 block text-[13px] text-muted-foreground">{opt.blurb}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
