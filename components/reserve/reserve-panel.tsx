"use client";

import { useEffect, useState } from "react";
import { useConvex } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Spinner } from "@/components/ui/spinner";
import { CheckIcon, CloseIcon } from "@/components/ui/icon";
import { AuthLink, FormError } from "@/components/auth/auth-shell";
import { legal } from "@/lib/legal/config";

type Status = "idle" | "invalid" | "checking" | "available" | "taken" | "error";

const USERNAME_RE = /^[a-zA-Z0-9_]{3,30}$/;
const passwordOk = (p: string) =>
  p.length >= 8 && /[a-z]/.test(p) && /[A-Z]/.test(p) && /[0-9]/.test(p);

export type ReserveFields = {
  username: string;
  email: string;
  password: string;
  agreed: boolean;
};

export function ReservePanel({
  fields,
  onChange,
  onSubmit,
  loading,
  error,
}: {
  fields: ReserveFields;
  onChange: (patch: Partial<ReserveFields>) => void;
  onSubmit: () => void;
  loading: boolean;
  error: string | null;
}) {
  const convex = useConvex();
  // Only the async result is stored; idle/invalid/checking are derived at
  // render (keeps setState out of the effect body).
  const [result, setResult] = useState<{
    name: string;
    available: boolean;
    error?: boolean;
  } | null>(null);

  const { username, email, password, agreed } = fields;
  const name = username.trim();
  const validFormat = USERNAME_RE.test(name);

  // Debounced availability check; setState happens only in the async callback,
  // and always fires (even on failure) so the field never sticks on "Checking".
  useEffect(() => {
    if (!validFormat) return;
    let active = true;
    const t = setTimeout(async () => {
      try {
        const available = await convex.query(api.profiles.usernameAvailable, {
          username: name,
        });
        if (active) setResult({ name, available });
      } catch {
        if (active) setResult({ name, available: false, error: true });
      }
    }, 400);
    return () => {
      active = false;
      clearTimeout(t);
    };
  }, [name, validFormat, convex]);

  const status: Status =
    name.length === 0
      ? "idle"
      : !validFormat
        ? "invalid"
        : result?.name === name
          ? result.error
            ? "error"
            : result.available
              ? "available"
              : "taken"
          : "checking";

  const canSubmit =
    status === "available" &&
    /.+@.+\..+/.test(email) &&
    passwordOk(password) &&
    agreed &&
    !loading;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (canSubmit) onSubmit();
      }}
      className="space-y-4 text-left"
    >
      <div>
        <Input
          id="reserve-username"
          label="Username"
          placeholder="your_username"
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
          leading={<span className="text-[15px]">@</span>}
          trailing={<StatusIcon status={status} />}
          value={username}
          onChange={(e) => onChange({ username: e.target.value })}
        />
        <UsernameStatus status={status} username={username.trim()} />
      </div>

      <Input
        id="reserve-email"
        type="email"
        label="Email"
        placeholder="you@example.com"
        autoComplete="email"
        hint="Where we'll reach you when Mazi opens."
        value={email}
        onChange={(e) => onChange({ email: e.target.value })}
      />

      <Input
        id="reserve-password"
        type="password"
        label="Password"
        autoComplete="new-password"
        minLength={8}
        hint="8+ characters, with an uppercase letter and a number."
        value={password}
        onChange={(e) => onChange({ password: e.target.value })}
      />

      <Checkbox checked={agreed} onCheckedChange={(v) => onChange({ agreed: v })}>
        I&rsquo;m at least {legal.minimumAge} years old and agree to the{" "}
        <AuthLink href="/legal/terms">Terms</AuthLink> and{" "}
        <AuthLink href="/legal/privacy">Privacy Policy</AuthLink>.
      </Checkbox>

      <FormError>{error}</FormError>

      <Button
        type="submit"
        fullWidth
        size="lg"
        loading={loading}
        disabled={!canSubmit}
      >
        Reserve @{username.trim() || "username"}
      </Button>
    </form>
  );
}

function UsernameStatus({
  status,
  username,
}: {
  status: Status;
  username: string;
}) {
  if (status === "idle") return null;
  const map: Record<Exclude<Status, "idle">, { text: string; cls: string }> = {
    invalid: {
      text: "3–30 letters, numbers, or underscores.",
      cls: "text-muted-foreground",
    },
    checking: { text: "Checking availability…", cls: "text-muted-foreground" },
    available: { text: `@${username} is available.`, cls: "text-foreground font-medium" },
    taken: { text: "That username is already reserved.", cls: "text-danger" },
    error: {
      text: "Couldn't check availability — try again.",
      cls: "text-muted-foreground",
    },
  };
  const { text, cls } = map[status];
  return (
    <p aria-live="polite" className={`mt-1.5 text-[13px] ${cls}`}>
      {text}
    </p>
  );
}

function StatusIcon({ status }: { status: Status }) {
  if (status === "checking") return <Spinner size={15} className="mr-1.5 text-subtle" />;
  if (status === "available")
    return (
      <span className="mr-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-foreground text-background">
        <CheckIcon size={12} strokeWidth={3} />
      </span>
    );
  if (status === "taken")
    return (
      <span className="mr-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-danger text-danger-foreground">
        <CloseIcon size={12} strokeWidth={3} />
      </span>
    );
  return null;
}
