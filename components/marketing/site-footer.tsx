import Link from "next/link";
import { Wordmark } from "@/components/ui/logo";
import { legal } from "@/lib/legal/config";

const LINKS = [
  { href: "/legal/privacy", label: "Privacy" },
  { href: "/legal/terms", label: "Terms" },
  { href: "/legal/guidelines", label: "Guidelines" },
  { href: "/legal/cookies", label: "Cookies" },
];

/** Footer shared by the public pages (landing, legal). */
export function SiteFooter({ className }: { className?: string }) {
  return (
    <footer className={className ?? "border-t border-border"}>
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex items-center gap-4">
          <Wordmark size="sm" />
          <span className="text-[13px] text-subtle">
            © {new Date().getFullYear()} {legal.appName}
          </span>
        </div>
        <nav aria-label="Legal" className="flex flex-wrap gap-x-6 gap-y-2 text-[13px]">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
