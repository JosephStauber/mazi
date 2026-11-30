import type { SVGProps } from "react";
import { cn } from "@/lib/utils/cn";

/**
 * Small ink drawings for quiet moments (the end of the feed). Drawn in the
 * text colour with one soft fill so they sit with the type, in both themes.
 * Never used for controls or navigation.
 */
export function TeacupDrawing({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 120 86"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={cn("text-foreground", className)}
      {...props}
    >
      <path className="stroke-subtle" d="M50 30c-6-5 5-9-1-17M64 30c-6-6 6-10 0-19" />
      <path
        className="fill-surface-2"
        stroke="none"
        d="M31 39c-1 17 9 29 27 29s28-12 27-29c-17-2.5-37-2.5-54 0Z"
      />
      <path d="M31 39c-1 17 9 29 27 29s28-12 27-29" />
      <path d="M30.5 39.5c17-3.2 37-3.2 55 0" />
      <path d="M85 44c11-2.5 14 13-1.5 15.5" />
      <path d="M16 72c26 6.5 62 6.5 88 0" />
      <path className="stroke-subtle" d="M34 77.5c16 2.6 36 2.6 52 0" />
    </svg>
  );
}

/**
 * A kid's dinosaur backpack, drawn for the landing page's sample post
 * ("she insisted on the dinosaur backpack"). Stands in for a photo.
 */
export function BackpackDrawing({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 200 120"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={cn("text-foreground", className)}
      {...props}
    >
      <path className="stroke-subtle" d="M34 107c44 3 88 3 132 0" />
      <path className="stroke-subtle" d="M80 46c-9 12-11 38-5 58M120 46c9 12 11 38 5 58" />
      <path
        className="fill-accent-muted"
        d="M76 46c0-12 10-21 24-21s24 9 24 21v51c0 6-4 9-10 9H86c-6 0-10-3-10-9Z"
      />
      <path d="M92 26c0-9 16-9 16 0" />
      <path d="M79 38l2-9 5 6M87 30l4-8 3 8M96 26l5-7 2 8M105 26l6-6 1 9M113 29l7-4-1 9M119 35l8-1-3 8" />
      <path d="M79 52c14 4 28 4 42 0" />
      <rect className="fill-surface" x="84" y="68" width="32" height="25" rx="6" />
      <path d="M84 76h32" />
      <circle cx="92" cy="59" r="1.8" fill="currentColor" stroke="none" />
      <circle cx="108" cy="59" r="1.8" fill="currentColor" stroke="none" />
      <path d="M96 62c2.5 2 5.5 2 8 0" />
    </svg>
  );
}
