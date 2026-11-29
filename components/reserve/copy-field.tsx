"use client";

import { useState } from "react";
import { Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CheckIcon } from "@/components/ui/icon";
import { fieldClassName } from "@/components/ui/input";
import { cn } from "@/lib/utils/cn";

/** Read-only value with a copy button (referral + invite links). */
export function CopyField({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked — the field is selectable as a fallback */
    }
  }

  return (
    <div className="flex gap-2">
      <input
        readOnly
        aria-label={label}
        value={value}
        onFocus={(e) => e.currentTarget.select()}
        className={cn(fieldClassName, "h-9 min-w-0 flex-1 bg-surface-2 px-3 text-[13px] text-muted-foreground")}
      />
      <Button
        variant="outline"
        onClick={copy}
        aria-label={copied ? "Copied" : `Copy ${label.toLowerCase()}`}
        leftIcon={copied ? <CheckIcon size={15} /> : <Copy size={15} aria-hidden />}
        className="min-w-[5.5rem]"
      >
        {copied ? "Copied" : "Copy"}
      </Button>
    </div>
  );
}
