"use client";

import { useState } from "react";
import { Mail } from "lucide-react";
import { authClient, authErrorMessage } from "@/lib/auth-client";
import { signupSchema } from "@/lib/validators/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { SocialButtons } from "@/components/auth/social-buttons";
import { AuthShell, AuthLink, FormError } from "@/components/auth/auth-shell";
import { legal } from "@/lib/legal/config";
import { useNextPath, withNext } from "@/lib/hooks/use-next-path";

export default function SignupPage() {
  const next = useNextPath();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [sentTo, setSentTo] = useState<string | null>(null);

  async function handleSubmit(formData: FormData) {
    if (!agreed) {
      setError(
        "Please confirm your age and accept the Terms and Privacy Policy."
      );
      return;
    }
    const parsed = signupSchema.safeParse({
      email: formData.get("email"),
      username: formData.get("username"),
      password: formData.get("password"),
      agreed: agreed ? "on" : "",
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0].message);
      return;
    }
    setLoading(true);
    setError(null);
    const { email, username, password } = parsed.data;
    const { error } = await authClient.signUp.email({
      email,
      password,
      // Better Auth requires a name; Mazi shows only the username.
      name: username,
      signupMeta: JSON.stringify({ username }),
      callbackURL: next,
    });
    setLoading(false);
    if (error) {
      setError(authErrorMessage(error));
      return;
    }
    // Email verification is required before the first sign-in.
    setSentTo(email);
  }

  if (sentTo) {
    return (
      <AuthShell
        title="Check your inbox"
        description={
          <>
            We sent a confirmation link to{" "}
            <span className="font-medium text-foreground">{sentTo}</span>. Open it
            to finish creating your account.
          </>
        }
        footer={<AuthLink href={withNext("/login", next)}>Back to log in</AuthLink>}
      >
        <div className="flex items-center gap-3 rounded-[var(--radius-lg)] border border-border bg-surface-2 px-4 py-3.5 text-[13px] text-muted-foreground">
          <Mail size={16} className="shrink-0 text-foreground" aria-hidden />
          Didn&rsquo;t get it? Check spam, or try signing up again in a few minutes.
        </div>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      title="Create your account"
      description="Keep up with friends and family. No ads, and your data stays yours."
      footer={
        <>
          Already on Mazi? <AuthLink href={withNext("/login", next)}>Log in</AuthLink>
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
            id="username"
            name="username"
            type="text"
            label="Username"
            placeholder="your_username"
            required
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            leading={<span className="text-[15px]">@</span>}
            hint="Letters, numbers, and underscores."
          />
          <Input
            id="email"
            name="email"
            type="email"
            label="Email"
            placeholder="you@example.com"
            required
            autoComplete="email"
          />
          <Input
            id="password"
            name="password"
            type="password"
            label="Password"
            required
            minLength={8}
            autoComplete="new-password"
            hint="8+ characters, with an uppercase letter and a number."
          />
          <Checkbox checked={agreed} onCheckedChange={setAgreed}>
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
            disabled={!agreed}
          >
            Create account
          </Button>
        </form>
      </div>
    </AuthShell>
  );
}
