"use client";

import { Slider } from "radix-ui";
import { TIME_SLIDER, reclaimedMinutes } from "@/lib/reserve/config";
import { useCountUp } from "@/lib/hooks/use-count-up";

function clock(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m}m`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
}

function AnimatedStat({
  value,
  unit,
  label,
  decimals = 0,
}: {
  value: number;
  unit: string;
  label: string;
  decimals?: number;
}) {
  const animated = useCountUp(value);
  return (
    <div className="px-3 py-4 text-center">
      <div className="text-2xl font-semibold tabular-nums tracking-[-0.02em] text-foreground sm:text-[28px]">
        {animated.toLocaleString(undefined, {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        })}
        <span className="ml-0.5 text-base font-medium text-muted-foreground">{unit}</span>
      </div>
      <div className="mt-1 text-[13px] text-muted-foreground">{label}</div>
    </div>
  );
}

/** Daily social-media time slider → animated "time you could reclaim". */
export function TimeSlider({
  minutes,
  onChange,
}: {
  minutes: number;
  onChange: (minutes: number) => void;
}) {
  const reclaimed = reclaimedMinutes(minutes);
  const weekHours = reclaimed.week / 60;
  const monthHours = reclaimed.month / 60;
  const yearDays = reclaimed.year / (60 * 24);

  return (
    <div className="space-y-8">
      <div className="text-center">
        <div className="text-5xl font-semibold tabular-nums tracking-[-0.04em] text-foreground">
          {clock(minutes)}
        </div>
        <div className="mt-1.5 text-sm text-muted-foreground">a day on social media</div>
      </div>

      <div>
        <Slider.Root
          min={TIME_SLIDER.min}
          max={TIME_SLIDER.max}
          step={TIME_SLIDER.step}
          value={[minutes]}
          onValueChange={([v]) => onChange(v)}
          className="relative flex h-6 w-full touch-none select-none items-center"
        >
          <Slider.Track className="relative h-1.5 grow overflow-hidden rounded-full bg-muted">
            <Slider.Range className="absolute h-full rounded-full bg-foreground" />
          </Slider.Track>
          <Slider.Thumb
            aria-label="Minutes per day on social media"
            className="block h-5 w-5 cursor-grab rounded-full border border-border-strong bg-surface shadow-md transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:cursor-grabbing"
          />
        </Slider.Root>
        <div className="mt-2 flex justify-between text-xs tabular-nums text-subtle">
          <span>{clock(TIME_SLIDER.min)}</span>
          <span>{clock(TIME_SLIDER.max)}+</span>
        </div>
      </div>

      <div>
        <p className="mb-2.5 text-[13px] font-medium text-muted-foreground">
          Time you could get back
        </p>
        <div className="grid grid-cols-3 divide-x divide-border overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface shadow-xs">
          <AnimatedStat value={weekHours} unit="h" label="per week" decimals={1} />
          <AnimatedStat value={monthHours} unit="h" label="per month" />
          <AnimatedStat value={yearDays} unit="d" label="per year" decimals={1} />
        </div>
      </div>
    </div>
  );
}
