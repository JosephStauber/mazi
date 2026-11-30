"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { authClient, authErrorMessage } from "@/lib/auth-client";
import { passwordSchema } from "@/lib/validators/auth";
import { Button, buttonClassName } from "@/components/ui/button";
import { CheckIcon } from "@/components/ui/icon";
import { AuthShell, AuthLink, FormError } from "@/components/auth/auth-shell";
import { Input } from "@/components/ui/input";

function ResetPasswordForm() {
  const params = useSearchParams();
  const token = params.get("token");
  const linkError = params.get("error");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  async function handleSubmit(formData: FormData) {
    const password = String(formData.get("password") ?? "");
    if (password !== String(formData.get("confirm") ?? "")) {
      setError("Passwords don't match");
      return;
    }
    const parsed = passwordSchema.safeParse(password);
    if (!parsed.success) {
      setError(parsed.error.issues[0].message);
      return;
    }
    if (!token) return;
    setLoading(true);
    setError(null);
    const { error } = await authClient.resetPassword({ newPassword: password, token });
    setLoading(false);
    if (error) {
      setError(authErrorMessage(error, "This reset link is invalid or has expired."));
      return;
    }
    setDone(true);
  }

  if (!token || linkError) {
    return (
      <div className="space-y-4">
        <FormError>This reset link is invalid or has expired.</FormError>
        <Link href="/forgot-password" className={buttonClassName({ size: "lg", fullWidth: true })}>
          Request a new link
        </Link>
      </div>
    );
  }

  if (done) {
    return (
      <div className="space-y-4">
        <p className="flex items-center gap-2.5 rounded-[var(--radius-md)] border border-border bg-surface-2 px-3 py-2.5 text-[13px] text-foreground">
          <CheckIcon size={15} /> Your password has been updated.
        </p>
        <Link href="/login" className={buttonClassName({ size: "lg", fullWidth: true })}>
          Log in
        </Link>
      </div>
    );
  }

  return (
    <form
          onSubmit={(e) => {
            e.preventDefault();
            void handleSubmit(new FormData(e.currentTarget));
          }}
          className="space-y-4"
        >
      <Input
        id="password"
        name="password"
        type="password"
        label="New password"
        required
        minLength={8}
        autoComplete="new-password"
        hint="8+ characters, with an uppercase letter and a number."
      />
      <Input
        id="confirm"
        name="confirm"
        type="password"
        label="Confirm new password"
        required
        autoComplete="new-password"
      />
      <FormError>{error}</FormError>
      <Button type="submit" fullWidth size="lg" loading={loading}>
        Update password
      </Button>
    </form>
  );
}

export default function ResetPasswordPage() {
  return (
    <AuthShell
      title="Choose a new password"
      description="Pick something you haven't used on Mazi before."
      footer={<AuthLink href="/login">Back to log in</AuthLink>}
    >
      <Suspense fallback={null}>
        <ResetPasswordForm />
      </Suspense>
    </AuthShell>
  );
}
