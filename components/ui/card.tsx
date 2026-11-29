import { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

interface CardProps {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
}

export function Card({ children, className, interactive }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-[var(--radius-lg)] border border-border bg-surface shadow-xs",
        interactive &&
          "transition-[border-color,box-shadow] duration-150 hover:border-border-strong hover:shadow-sm",
        className
      )}
    >
      {children}
    </div>
  );
}

/** A titled group of rows (settings, creator tools, invite panels). */
export function Panel({
  title,
  description,
  action,
  children,
  className,
  bodyClassName,
}: {
  title?: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <section className={cn("space-y-2", className)}>
      {(title || description || action) && (
        <div className="flex items-end justify-between gap-3 px-1">
          <div className="min-w-0">
            {title && (
              <h2 className="text-[13px] font-medium text-muted-foreground">{title}</h2>
            )}
            {description && (
              <p className="mt-0.5 text-[13px] leading-snug text-subtle">{description}</p>
            )}
          </div>
          {action}
        </div>
      )}
      <div
        className={cn(
          "overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface shadow-xs",
          bodyClassName
        )}
      >
        {children}
      </div>
    </section>
  );
}

/** One row inside a Panel: label + description on the left, control on the right. */
export function PanelRow({
  label,
  description,
  children,
  className,
}: {
  label: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5 border-b border-border px-4 py-3.5 last:border-b-0",
        className
      )}
    >
      <div className="min-w-0 flex-1 basis-[12rem]">
        <div className="text-sm font-medium text-foreground">{label}</div>
        {description && (
          <div className="mt-0.5 text-[13px] leading-snug text-muted-foreground">{description}</div>
        )}
      </div>
      {children && <div className="flex shrink-0 items-center gap-2">{children}</div>}
    </div>
  );
}
