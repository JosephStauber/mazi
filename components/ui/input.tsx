import { InputHTMLAttributes, ReactNode, forwardRef, useId } from "react";
import { cn } from "@/lib/utils/cn";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: ReactNode;
  /** Element rendered inside the field on the left (e.g. "@" or an icon). */
  leading?: ReactNode;
  /** Element rendered inside the field on the right. */
  trailing?: ReactNode;
}

/** Shared field chrome for inputs, textareas and selects. */
export const fieldClassName = cn(
  "w-full rounded-[var(--radius-md)] border border-border-strong bg-surface text-base sm:text-[15px] text-foreground shadow-xs",
  "placeholder:text-subtle transition-[border-color,box-shadow] duration-150",
  "hover:border-subtle/60",
  "focus-visible:outline-none focus-visible:border-foreground/50 focus-visible:ring-[3px] focus-visible:ring-foreground/8",
  "disabled:cursor-not-allowed disabled:opacity-50",
  "aria-invalid:border-danger aria-invalid:focus-visible:ring-danger/15"
);

export function FieldLabel({ htmlFor, children }: { htmlFor?: string; children: ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="block text-[13px] font-medium text-foreground">
      {children}
    </label>
  );
}

export function FieldMessage({ id, error, hint }: { id: string; error?: string; hint?: ReactNode }) {
  if (error) {
    return (
      <p id={id} className="text-[13px] text-danger">
        {error}
      </p>
    );
  }
  if (hint) {
    return (
      <p id={id} className="text-[13px] text-muted-foreground">
        {hint}
      </p>
    );
  }
  return null;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, leading, trailing, className, id, ...props }, ref) => {
    const autoId = useId();
    const fieldId = id ?? autoId;
    const msgId = `${fieldId}-msg`;
    return (
      <div className="space-y-1.5">
        {label && <FieldLabel htmlFor={fieldId}>{label}</FieldLabel>}
        <div className="relative">
          {leading && (
            <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-subtle">
              {leading}
            </span>
          )}
          <input
            ref={ref}
            id={fieldId}
            aria-invalid={error ? true : undefined}
            aria-describedby={error || hint ? msgId : undefined}
            className={cn(
              fieldClassName,
              "h-10 px-3",
              leading ? "pl-9" : undefined,
              trailing ? "pr-10" : undefined,
              className
            )}
            {...props}
          />
          {trailing && (
            <span className="absolute inset-y-0 right-1.5 flex items-center">{trailing}</span>
          )}
        </div>
        <FieldMessage id={msgId} error={error} hint={hint} />
      </div>
    );
  }
);

Input.displayName = "Input";
