import { ButtonHTMLAttributes, forwardRef, ReactNode } from "react";
import { cn } from "@/lib/utils/cn";
import { Spinner } from "@/components/ui/spinner";

type Variant = "default" | "outline" | "ghost" | "danger" | "subtle" | "accent";
type Size = "xs" | "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  fullWidth?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

const variantStyles: Record<Variant, string> = {
  // Ink: the primary action everywhere.
  default:
    "bg-foreground text-background shadow-xs hover:bg-foreground/88",
  outline:
    "border border-border-strong bg-surface text-foreground shadow-xs hover:bg-muted hover:border-border-strong",
  ghost: "bg-transparent text-foreground hover:bg-muted",
  subtle: "bg-muted text-foreground hover:bg-border",
  danger: "bg-danger text-danger-foreground shadow-xs hover:bg-danger/90",
  // Reserved for rare brand moments; primary actions use `default`.
  accent: "bg-accent text-accent-foreground shadow-xs hover:bg-accent/90",
};

const sizeStyles: Record<Size, string> = {
  xs: "h-7 px-3 text-[13px] gap-1.5",
  sm: "h-8 px-3.5 text-[13px] gap-1.5",
  md: "h-9 px-4 text-sm gap-2",
  lg: "h-11 px-5 text-[15px] gap-2",
};

/**
 * Shared button styling so a link that should look like a button can be a single
 * interactive `<a>` (no invalid `<a><button>` nesting).
 */
export function buttonClassName({
  variant = "default",
  size = "md",
  fullWidth = false,
  className,
}: {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
  className?: string;
} = {}) {
  return cn(
    "relative inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full font-medium select-none touch-manipulation",
    "transition-[background-color,border-color,color,box-shadow,transform,opacity] duration-150 ease-out",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
    "active:scale-[0.98] disabled:pointer-events-none disabled:opacity-45",
    variantStyles[variant],
    sizeStyles[size],
    fullWidth && "w-full",
    className
  );
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "default",
      size = "md",
      loading = false,
      fullWidth = false,
      leftIcon,
      rightIcon,
      disabled,
      className,
      children,
      type = "button",
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        className={buttonClassName({ variant, size, fullWidth, className })}
        {...props}
      >
        {loading && <Spinner size={15} className="absolute" />}
        <span
          className={cn(
            "inline-flex items-center justify-center gap-[inherit]",
            loading && "invisible"
          )}
        >
          {leftIcon}
          {children}
          {rightIcon}
        </span>
      </button>
    );
  }
);

Button.displayName = "Button";
