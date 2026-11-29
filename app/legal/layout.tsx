import Link from "next/link";
import { Wordmark } from "@/components/ui/logo";
import { buttonClassName } from "@/components/ui/button";
import { SiteFooter } from "@/components/marketing/site-footer";
import { LegalNav } from "@/components/legal/legal-nav";

export default function LegalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-xl backdrop-saturate-150">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <Link href="/" aria-label="Mazi home">
            <Wordmark />
          </Link>
          <Link href="/" className={buttonClassName({ variant: "ghost", size: "sm" })}>
            Back to Mazi
          </Link>
        </div>
      </header>

      <div className="mx-auto grid w-full max-w-6xl flex-1 gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[200px_1fr] lg:gap-16">
        <LegalNav />
        <main className="min-w-0 max-w-[680px]">{children}</main>
      </div>

      <SiteFooter />
    </div>
  );
}
