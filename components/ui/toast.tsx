"use client";

import { ReactNode, useCallback, useMemo } from "react";
import { Toaster, toast as sonner } from "sonner";
import { useTheme } from "@/components/ui/theme";

type ToastVariant = "default" | "success" | "error";

/**
 * Toasts on Sonner (stacking, swipe-to-dismiss, enter/exit, a11y live region),
 * behind Mazi's original `toast(message, variant)` API so call sites are
 * unchanged.
 */
export function useToast() {
  const toast = useCallback((message: string, variant: ToastVariant = "default") => {
    if (variant === "success") sonner.success(message);
    else if (variant === "error") sonner.error(message);
    else sonner(message);
  }, []);
  return useMemo(() => ({ toast }), [toast]);
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const { resolved } = useTheme();
  return (
    <>
      {children}
      <Toaster
        theme={resolved}
        position="bottom-center"
        // Clear the mobile tab bar; sit near the edge on desktop.
        mobileOffset={{ bottom: "calc(4.75rem + env(safe-area-inset-bottom))" }}
        offset={{ bottom: 24 }}
        gap={8}
        duration={3600}
        toastOptions={{
          classNames: {
            toast:
              "!rounded-[var(--radius-lg)] !border-border !bg-surface !text-foreground !shadow-lg !font-sans !text-sm !gap-2.5 !py-3 !px-4",
            title: "!font-medium",
            icon: "!text-muted-foreground",
            success: "[&_[data-icon]]:!text-foreground",
            error: "[&_[data-icon]]:!text-danger",
          },
        }}
      />
    </>
  );
}
