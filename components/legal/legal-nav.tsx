"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils/cn";

const DOCS = [
  { href: "/legal/privacy", label: "Privacy Policy" },
  { href: "/legal/terms", label: "Terms of Service" },
  { href: "/legal/guidelines", label: "Community Guidelines" },
  { href: "/legal/cookies", label: "Cookie Notice" },
];

/** Document switcher: a sticky list on desktop, a scrollable row on mobile. */
export function LegalNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Legal documents" className="lg:sticky lg:top-28 lg:self-start">
      <p className="mb-3 hidden text-[13px] font-medium text-subtle lg:block">Policies</p>
      <ul className="no-scrollbar -mx-5 flex gap-1 overflow-x-auto px-5 lg:mx-0 lg:flex-col lg:px-0">
        {DOCS.map((d) => {
          const active = pathname === d.href;
          return (
            <li key={d.href} className="shrink-0">
              <Link
                href={d.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "block rounded-full px-3 py-1.5 text-sm transition-colors lg:rounded-[var(--radius-sm)] lg:px-2.5",
                  active
                    ? "bg-muted font-medium text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {d.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
