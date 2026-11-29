"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, HeartHandshake, ShieldCheck, Users } from "lucide-react";
import { Button, buttonClassName } from "@/components/ui/button";
import { CheckIcon } from "@/components/ui/icon";
import { Wordmark } from "@/components/ui/logo";
import { authClient, authErrorMessage } from "@/lib/auth-client";
import { reserveSchema } from "@/lib/validators/reserve";
import { TIME_SLIDER, reclaimedMinutes } from "@/lib/reserve/config";
import { cn } from "@/lib/utils/cn";
import { SurveyChips } from "./survey-chips";
import { TimeSlider } from "./time-slider";
import { PricingCards } from "./pricing-cards";
import { ReservePanel, type ReserveFields } from "./reserve-panel";
import { InvitePanel } from "./invite-panel";

// Funnel steps 0..6 form the journey; step 7 is the terminal confirmation.
const LAST_JOURNEY_STEP = 6;

type Result = {
  username: string;
  referralCode: string | null;
  needsEmailConfirmation: boolean;
};

export function ReserveFlow({ referredBy }: { referredBy?: string }) {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [reasons, setReasons] = useState<string[]>([]);
  const [minutes, setMinutes] = useState(TIME_SLIDER.default);
  const [fields, setFields] = useState<ReserveFields>({
    username: "",
    email: "",
    password: "",
    agreed: false,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(null);

  const next = () => {
    setError(null);
    setDirection(1);
    setStep((s) => s + 1);
  };
  const back = () => {
    setError(null);
    setDirection(-1);
    setStep((s) => Math.max(0, s - 1));
  };

  const toggleReason = (id: string) =>
    setReasons((r) => (r.includes(id) ? r.filter((x) => x !== id) : [...r, id]));

  async function submitReserve() {
    setLoading(true);
    setError(null);
    try {
      const parsed = reserveSchema.safeParse({
        ...fields,
        reasons,
        dailyMinutes: minutes,
        referredBy,
      });
      if (!parsed.success) {
        setError(parsed.error.issues[0].message);
        return;
      }
      const { email, username, password } = parsed.data;
      // A real account in `reserved` tier: the Convex signup trigger records
      // the survey + referral from signupMeta, and the tier from server config
      // (convex/lib/accounts.ts). Email confirmation is required, so the
      // referral link is shown on /welcome after the user confirms.
      const { error } = await authClient.signUp.email({
        email,
        password,
        name: username,
        signupMeta: JSON.stringify({
          username,
          reasons: parsed.data.reasons,
          dailyMinutes: parsed.data.dailyMinutes,
          referredBy: parsed.data.referredBy,
        }),
        callbackURL: "/welcome",
      });
      if (error) {
        setError(authErrorMessage(error));
        return;
      }
      setResult({ username, referralCode: null, needsEmailConfirmation: true });
      setDirection(1);
      setStep(7);
    } catch {
      setError(
        "Something went wrong — check your connection and try again."
      );
    } finally {
      setLoading(false);
    }
  }

  const reclaimedYearDays = Math.round(
    reclaimedMinutes(minutes).year / (60 * 24)
  );

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <header className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link href="/" aria-label="Mazi home">
          <Wordmark />
        </Link>
        <Link href="/login" className={buttonClassName({ variant: "ghost", size: "sm" })}>
          Log in
        </Link>
      </header>

      {step >= 1 && step <= LAST_JOURNEY_STEP && (
        <Progress step={step} total={LAST_JOURNEY_STEP} />
      )}

      <main className="flex flex-1 flex-col items-center justify-center px-5 pb-14 pt-8">
        <div className="w-full max-w-[30rem]">
          <AnimatePresence mode="wait" initial={false} custom={direction}>
            <motion.div
              key={step}
              custom={direction}
              initial={{ opacity: 0, x: direction * 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -16 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              {step === 0 && (
                <div className="text-center">
                  <p className="text-sm font-medium text-muted-foreground">
                    Mazi opens soon
                  </p>
                  <h1 className="display-heading mt-4 text-balance text-[clamp(2.5rem,9vw,3.75rem)] text-foreground">
                    Closer to the people who matter.
                  </h1>
                  <p className="mx-auto mt-5 max-w-md text-pretty text-[17px] leading-relaxed text-muted-foreground">
                    Catch up with your friends and family in five minutes, then
                    get back to living your life. No strangers, no ads, nothing
                    about you shared or sold.
                  </p>
                  <div className="mx-auto mt-9 max-w-xs">
                    <Button size="lg" fullWidth onClick={next}>
                      Get started
                    </Button>
                    <p className="mt-3 text-[13px] text-subtle">About a minute. Free during early access.</p>
                  </div>
                </div>
              )}

              {step === 1 && (
                <Step
                  title="Social media was meant to bring us closer"
                  subtitle="Mazi goes back to that. Three things we won't compromise on:"
                >
                  <ul className="overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface shadow-xs">
                    <Pillar
                      icon={<HeartHandshake size={18} aria-hidden />}
                      title="Your people, not strangers"
                      body="Your feed is the friends and family you choose. No influencers, no suggested accounts."
                    />
                    <Pillar
                      icon={<ShieldCheck size={18} aria-hidden />}
                      title="Your data stays yours"
                      body="No ads, no profiling, and we never share or sell your data."
                    />
                    <Pillar
                      icon={<Users size={18} aria-hidden />}
                      title="Small communities"
                      body="Spaces for your family, your friends, your team or your street."
                    />
                  </ul>
                  <StepNav onNext={next} onBack={back} nextLabel="Continue" />
                </Step>
              )}

              {step === 2 && (
                <Step
                  title="What wears you down about social media?"
                  subtitle="Pick any that apply. It helps decide what we build next."
                >
                  <SurveyChips selected={reasons} onToggle={toggleReason} />
                  <StepNav
                    onNext={next}
                    onBack={back}
                    nextLabel={reasons.length ? "Continue" : "Skip"}
                  />
                </Step>
              )}

              {step === 3 && (
                <Step
                  title="How much time does it take?"
                  subtitle="Drag to your honest daily average."
                >
                  <TimeSlider minutes={minutes} onChange={setMinutes} />
                  <StepNav onNext={next} onBack={back} nextLabel="Continue" />
                </Step>
              )}

              {step === 4 && (
                <Step
                  title="Catch up in five minutes. Then go live your life."
                  subtitle={`Less time scrolling past strangers and ads could give you back about ${reclaimedYearDays} days a year.`}
                >
                  <ul className="space-y-3">
                    {[
                      "See what your friends and family are up to, then put your phone down.",
                      "The feed ends when you're caught up. No bottomless scroll.",
                      "Nothing random to scroll past: no ads, no viral strangers.",
                    ].map((line) => (
                      <li key={line} className="flex items-start gap-3 text-[15px] text-foreground">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-foreground text-background">
                          <CheckIcon size={12} strokeWidth={3} />
                        </span>
                        {line}
                      </li>
                    ))}
                  </ul>
                  <StepNav onNext={next} onBack={back} nextLabel="Continue" />
                </Step>
              )}

              {step === 5 && (
                <Step
                  title="Free while we're testing"
                  subtitle="Mazi is free for everyone during early access, then $4.99 a month. Reserving now gets you in first."
                >
                  <PricingCards />
                  <StepNav onNext={next} onBack={back} nextLabel="Reserve my username" />
                </Step>
              )}

              {step === 6 && (
                <Step
                  title="Reserve your username"
                  subtitle="We'll email you the moment your spot opens."
                >
                  <ReservePanel
                    fields={fields}
                    onChange={(patch) => setFields((f) => ({ ...f, ...patch }))}
                    onSubmit={submitReserve}
                    loading={loading}
                    error={error}
                  />
                  <BackLink onClick={back} />
                </Step>
              )}

              {step === 7 && result && (
                <InvitePanel
                  username={result.username}
                  referralCode={result.referralCode}
                  needsEmailConfirmation={result.needsEmailConfirmation}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      <footer className="flex justify-center gap-5 pb-8 text-[13px] text-subtle">
        <Link href="/legal/privacy" className="transition-colors hover:text-foreground">
          Privacy
        </Link>
        <Link href="/legal/terms" className="transition-colors hover:text-foreground">
          Terms
        </Link>
      </footer>
    </div>
  );
}

function Progress({ step, total }: { step: number; total: number }) {
  return (
    <div className="mx-auto w-full max-w-[30rem] px-5">
      <div className="flex items-center justify-between text-[13px]">
        <span className="font-medium text-foreground">
          Step {step} of {total}
        </span>
      </div>
      <div
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={total}
        aria-valuenow={step}
        aria-label="Reservation progress"
        className="mt-2.5 flex gap-1"
      >
        {Array.from({ length: total }).map((_, i) => (
          <span key={i} className="h-1 flex-1 overflow-hidden rounded-full bg-muted">
            <span
              className={cn(
                "block h-full origin-left rounded-full bg-foreground transition-transform duration-300 ease-out",
                i < step ? "scale-x-100" : "scale-x-0"
              )}
            />
          </span>
        ))}
      </div>
    </div>
  );
}

function Step({
  title,
  subtitle,
  children,
}: {
  title: React.ReactNode;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-7">
        <h2 className="text-balance text-[28px] font-semibold leading-[1.15] tracking-[-0.03em] text-foreground">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-2.5 text-pretty text-[15px] leading-relaxed text-muted-foreground">
            {subtitle}
          </p>
        )}
      </div>
      {children}
    </div>
  );
}

function Pillar({ icon, title, body }: { icon: React.ReactNode; title: string; body: string }) {
  return (
    <li className="flex gap-3.5 border-b border-border p-4 last:border-b-0">
      <span className="mt-0.5 text-muted-foreground">{icon}</span>
      <div>
        <h3 className="text-[15px] font-semibold text-foreground">{title}</h3>
        <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">{body}</p>
      </div>
    </li>
  );
}

function BackLink({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="mx-auto mt-3 flex h-9 items-center gap-1.5 rounded-full px-3 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
    >
      <ArrowLeft size={15} aria-hidden />
      Back
    </button>
  );
}

function StepNav({
  onNext,
  onBack,
  nextLabel,
}: {
  onNext: () => void;
  onBack: () => void;
  nextLabel: string;
}) {
  return (
    <div className="mt-8">
      <Button size="lg" fullWidth onClick={onNext}>
        {nextLabel}
      </Button>
      <BackLink onClick={onBack} />
    </div>
  );
}
