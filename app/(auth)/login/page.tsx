"use client";

import { useState } from "react";
import Link from "next/link";
import { authClient, authErrorMessage } from "@/lib/auth-client";
import { loginSchema } from "@/lib/validators/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { KeyRound } from "lucide-react";
import { SocialButtons } from "@/components/auth/social-buttons";
import { AuthShell, AuthLink, FormError } from "@/components/auth/auth-shell";
import { useNextPath, withNext } from "@/lib/hooks/use-next-path";

export default function LoginPage() {
  const next = useNextPath();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [passkeyLoading, setPasskeyLoading] = useState(false);
  const [unverifiedEmail, setUnverifiedEmail] = useState<string | null>(null);
  const [resent, setResent] = useState(false);

  async function handleSubmit(formData: FormData) {
    setError(null);
    setUnverifiedEmail(null);
    const parsed = loginSchema.safeParse({
      email: formData.get("email"),
      password: formData.get("password"),
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0].message);
      return;
    }
    setLoading(true);
    const { error } = await authClient.signIn.email(parsed.data);
    if (error) {
      setLoading(false);
      if (error.code === "EMAIL_NOT_VERIFIED") {
        setUnverifiedEmail(parsed.data.email);
        setError("Confirm your email first — check your inbox for the link.");
      } else {
        setError(authErrorMessage(error, "Invalid email or password"));
      }
      return;
    }
    // Full navigation so the server layouts see the new session cookie.
    window.location.href = next;
  }

  async function handlePasskey() {
    setError(null);
    setPasskeyLoading(true);
    const result = await authClient.signIn.passkey();
    if (result?.error) {
      setPasskeyLoading(false);
      setError(authErrorMessage(result.error, "Passkey sign-in was cancelled"));
      return;
    }
    window.location.href = next;
  }

  async function resendVerification() {
    if (!unverifiedEmail) return;
    await authClient.sendVerificationEmail({ email: unverifiedEmail, callbackURL: next });
    setResent(true);
  }

  return (
    <AuthShell
      title="Log in to Mazi"
      description="Welcome back."
      footer={
        <>
          New to Mazi? <AuthLink href={withNext("/signup", next)}>Create an account</AuthLink>
        </>
      }
    >
      <div className="space-y-4">
        <SocialButtons callbackURL={next} onError={setError} />

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void handleSubmit(new FormData(e.currentTarget));
          }}
          className="space-y-4"
        >
          <Input
            id="email"
            name="email"
            type="email"
            label="Email"
            placeholder="you@example.com"
            required
            autoComplete="email webauthn"
          />
          <div className="space-y-1.5">
            <div className="flex items-baseline justify-between">
              <label htmlFor="password" className="text-[13px] font-medium text-foreground">
                Password
              </label>
              <Link
                href="/forgot-password"
                className="text-[13px] text-muted-foreground transition-colors hover:text-foreground"
              >
                Forgot password?
              </Link>
            </div>
            <Input
              id="password"
              name="password"
              type="password"
              required
              autoComplete="current-password webauthn"
            />
          </div>
          <FormError>{error}</FormError>
          {unverifiedEmail && (
            <button
              type="button"
              onClick={resendVerification}
              disabled={resent}
              className="text-[13px] font-medium text-foreground underline decoration-border-strong underline-offset-[3px] hover:decoration-foreground disabled:no-underline disabled:opacity-60"
            >
              {resent ? "Confirmation email sent" : "Resend confirmation email"}
            </button>
          )}
          <Button type="submit" fullWidth size="lg" loading={loading}>
            Log in
          </Button>
        </form>

        <Button
          variant="outline"
          fullWidth
          size="lg"
          loading={passkeyLoading}
          onClick={handlePasskey}
          leftIcon={<KeyRound size={16} aria-hidden />}
        >
          Log in with a passkey
        </Button>
      </div>
    </AuthShell>
  );
}
