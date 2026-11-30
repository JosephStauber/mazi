export function formatRelative(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);

  if (diffSec < 60) return "just now";
  if (diffMin < 60) return `${diffMin}m`;
  if (diffHour < 24) return `${diffHour}h`;
  if (diffDay < 7) return `${diffDay}d`;

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

export function formatJoinDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
}

// ---------------------------------------------------------------------------
// Feed time: day headings ("Today", "Yesterday", "Friday") with clock times
// under them, instead of "7h" / "1d". All in the viewer's local time.

const DAY_MS = 24 * 60 * 60 * 1000;

function startOfDay(d: Date): number {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
}

/** Whole calendar days between `date` and `now` (0 = same local day). */
function daysAgo(date: Date, now: Date): number {
  return Math.round((startOfDay(now) - startOfDay(date)) / DAY_MS);
}

/** Stable key for grouping posts by local calendar day. */
export function dayKey(dateStr: string): string {
  const d = new Date(dateStr);
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
}

/** The heading for a day in the feed, plus an optional quieter date. */
export function formatDayHeading(
  dateStr: string,
  now: Date = new Date()
): { label: string; detail?: string } {
  const date = new Date(dateStr);
  const ago = daysAgo(date, now);
  if (ago <= 0) return { label: "Today" };
  if (ago === 1) return { label: "Yesterday" };
  const monthDay = date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  if (ago < 7) {
    return {
      label: date.toLocaleDateString("en-US", { weekday: "long" }),
      detail: monthDay,
    };
  }
  return {
    label: date.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      ...(date.getFullYear() !== now.getFullYear() && { year: "numeric" }),
    }),
  };
}

/** A post's time under its day heading: "just now", "12 min ago", "6:12 pm". */
export function formatClock(dateStr: string, now: Date = new Date()): string {
  const date = new Date(dateStr);
  const diffMin = Math.floor((now.getTime() - date.getTime()) / 60000);
  if (diffMin < 1) return "just now";
  if (diffMin < 60) return `${diffMin} min ago`;
  return date
    .toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })
    .toLowerCase();
}

export type PartOfDay = "morning" | "afternoon" | "evening" | "night";

export function partOfDay(now: Date = new Date()): PartOfDay {
  const h = now.getHours();
  if (h < 5) return "night";
  if (h < 12) return "morning";
  if (h < 17) return "afternoon";
  return "evening";
}

/** "today", "since yesterday", "since Friday", "since Nov 3". */
export function formatSince(dateStr: string, now: Date = new Date()): string {
  const date = new Date(dateStr);
  const ago = daysAgo(date, now);
  if (ago <= 0) return "today";
  if (ago === 1) return "since yesterday";
  if (ago < 7) return `since ${date.toLocaleDateString("en-US", { weekday: "long" })}`;
  return `since ${date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    ...(date.getFullYear() !== now.getFullYear() && { year: "numeric" }),
  })}`;
}
