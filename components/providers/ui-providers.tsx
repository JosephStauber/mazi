"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { Tooltip } from "radix-ui";

/**
 * App-wide UI context: motion honours the OS reduced-motion setting, and one
 * tooltip provider gives every tooltip the same open delay.
 */
export function UIProviders({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}>
      <Tooltip.Provider delayDuration={350} skipDelayDuration={150}>
        {children}
      </Tooltip.Provider>
    </MotionConfig>
  );
}
