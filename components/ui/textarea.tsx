import { TextareaHTMLAttributes, forwardRef, useId } from "react";
import { cn } from "@/lib/utils/cn";
import { FieldLabel, FieldMessage, fieldClassName } from "@/components/ui/input";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, hint, className, id, ...props }, ref) => {
    const autoId = useId();
    const fieldId = id ?? autoId;
    const msgId = `${fieldId}-msg`;
    return (
      <div className="space-y-1.5">
        {label && <FieldLabel htmlFor={fieldId}>{label}</FieldLabel>}
        <textarea
          ref={ref}
          id={fieldId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error || hint ? msgId : undefined}
          className={cn(
            fieldClassName,
            "min-h-[88px] resize-none px-3 py-2.5 leading-relaxed",
            className
          )}
          {...props}
        />
        <FieldMessage id={msgId} error={error} hint={hint} />
      </div>
    );
  }
);

Textarea.displayName = "Textarea";
