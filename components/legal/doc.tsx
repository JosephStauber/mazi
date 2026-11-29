import { legal } from "@/lib/legal/config";

export function DocHeader({ title }: { title: string }) {
  return (
    <header className="mb-10 border-b border-border pb-8">
      <h1 className="text-balance text-4xl font-semibold tracking-[-0.035em] text-foreground sm:text-[2.75rem] sm:leading-[1.1]">
        {title}
      </h1>
      <p className="mt-3 text-sm text-muted-foreground">
        Last updated {legal.effectiveDate}
      </p>
    </header>
  );
}

export function Section({
  id,
  title,
  children,
}: {
  id?: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mt-12 scroll-mt-24 first:mt-0">
      <h2 className="text-lg font-semibold tracking-[-0.015em] text-foreground">{title}</h2>
      <div className="mt-3 space-y-4 text-[15px] leading-[1.7] text-muted-foreground">
        {children}
      </div>
    </section>
  );
}

export function P({ children }: { children: React.ReactNode }) {
  return <p>{children}</p>;
}

export function UL({ children }: { children: React.ReactNode }) {
  return <ul className="space-y-2.5">{children}</ul>;
}

export function LI({ children }: { children: React.ReactNode }) {
  return (
    <li className="relative pl-5">
      <span aria-hidden className="absolute left-0.5 top-[0.7em] h-1 w-1 rounded-full bg-subtle" />
      {children}
    </li>
  );
}

export function Strong({ children }: { children: React.ReactNode }) {
  return <strong className="font-medium text-foreground">{children}</strong>;
}

/** Highlighted notice that the text is a template needing legal review. */
export function ReviewNotice() {
  return (
    <div className="mb-10 rounded-[var(--radius-lg)] border border-border bg-surface-2 px-4 py-3.5 text-sm leading-relaxed text-muted-foreground">
      <strong className="font-medium text-foreground">Template — review before launch.</strong>{" "}
      This document is a good-faith starting point, not legal advice. Replace
      the placeholder details and have it reviewed by a qualified lawyer for
      your jurisdiction.
    </div>
  );
}
