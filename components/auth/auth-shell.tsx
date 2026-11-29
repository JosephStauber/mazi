import { ReactNode } from "react";
import Link from "next/link";
import { Wordmark } from "@/components/ui/logo";
import { cn } from "@/lib/utils/cn";

/** Shared frame for the sign-in family of screens. */
export function AuthShell({
  title,
  description,
  children,
  footer,
  className,
}: {
  title: string;
  description?: ReactNode;
  children: ReactNode;
  /** Line under the form (e.g. "Don't have an account? Sign up"). */
  footer?: ReactNode;
  className?: string;
}) {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <main className="flex flex-1 items-center justify-center px-5 py-14">
        <div className={cn("w-full max-w-[360px]", className)}>
          <Link href="/" aria-label="Mazi home" className="inline-flex">
            <Wordmark size="lg" />
          </Link>
          <h1 className="mt-7 text-2xl font-semibold tracking-[-0.025em] text-foreground">
            {title}
          </h1>
          {description && (
            <p className="mt-1.5 text-[15px] leading-relaxed text-muted-foreground">
              {description}
            </p>
          )}
          <div className="mt-8">{children}</div>
          {footer && <p className="mt-8 text-sm text-muted-foreground">{footer}</p>}
        </div>
      </main>
      <footer className="flex justify-center gap-5 pb-8 text-[13px] text-subtle">
        <Link href="/legal/privacy" className="transition-colors hover:text-foreground">
          Privacy
        </Link>
        <Link href="/legal/terms" className="transition-colors hover:text-foreground">
          Terms
        </Link>
      </footer>
    </div>
  );
}

/** Inline text link used in auth footers and helper copy. */
export function AuthLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="font-medium text-foreground underline decoration-border-strong underline-offset-[3px] transition-colors hover:decoration-foreground"
    >
      {children}
    </Link>
  );
}

/** Form-level error message with a live region. */
export function FormError({ children }: { children: ReactNode }) {
  if (!children) return null;
  return (
    <p
      role="alert"
      className="rounded-[var(--radius-md)] border border-danger/20 bg-danger/[0.06] px-3 py-2.5 text-[13px] leading-snug text-danger"
    >
      {children}
    </p>
  );
}
