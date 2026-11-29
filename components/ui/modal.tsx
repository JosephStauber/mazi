"use client";

import { ReactNode } from "react";
import { Dialog } from "radix-ui";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils/cn";
import { CloseIcon } from "@/components/ui/icon";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  description?: ReactNode;
  children?: ReactNode;
  className?: string;
  /** Hide the corner close button (e.g. for confirm dialogs with explicit actions). */
  hideClose?: boolean;
}

/**
 * Accessible dialog (Radix: focus trap, scroll lock, Esc, labelled by its
 * title) with a soft scale/fade enter + exit.
 */
export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  className,
  hideClose,
}: ModalProps) {
  return (
    <Dialog.Root open={open} onOpenChange={(o) => !o && onClose()}>
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div
                className="fixed inset-0 z-[100] bg-overlay backdrop-blur-[2px]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 }}
              />
            </Dialog.Overlay>
            <div className="fixed inset-0 z-[101] pointer-events-none flex items-end justify-center p-3 sm:items-center sm:p-6">
              <Dialog.Content asChild forceMount>
                <motion.div
                  className={cn(
                    "pointer-events-auto relative w-full max-w-[26rem] rounded-[var(--radius-xl)] border border-border bg-surface p-5 text-foreground shadow-lg focus:outline-none sm:p-6",
                    className
                  )}
                  initial={{ opacity: 0, scale: 0.97, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98, y: 4 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                >
                  {title ? (
                    <Dialog.Title className="pr-8 text-[17px] font-semibold tracking-tight text-foreground">
                      {title}
                    </Dialog.Title>
                  ) : (
                    <Dialog.Title className="sr-only">Dialog</Dialog.Title>
                  )}
                  {description ? (
                    <Dialog.Description className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {description}
                    </Dialog.Description>
                  ) : (
                    <Dialog.Description className="sr-only">{title ?? "Dialog"}</Dialog.Description>
                  )}
                  {children}
                  {!hideClose && (
                    <Dialog.Close
                      aria-label="Close"
                      className="absolute right-3.5 top-3.5 flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    >
                      <CloseIcon size={17} />
                    </Dialog.Close>
                  )}
                </motion.div>
              </Dialog.Content>
            </div>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}

/** Right-aligned action row for the bottom of a Modal. */
export function ModalActions({ children }: { children: ReactNode }) {
  return (
    <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">{children}</div>
  );
}
