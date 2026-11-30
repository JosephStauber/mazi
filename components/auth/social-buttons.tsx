"use client";

import { useState } from "react";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Button } from "@/components/ui/button";
import { authClient, authErrorMessage } from "@/lib/auth-client";

function GoogleMark() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden>
      <path fill="#4285F4" d="M23.5 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.46a5.52 5.52 0 0 1-2.4 3.62v3h3.88c2.27-2.09 3.56-5.17 3.56-8.65z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.96-1.07 7.94-2.9l-3.88-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.95H1.28v3.1A12 12 0 0 0 12 24z" />
      <path fill="#FBBC05" d="M5.29 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.28a12 12 0 0 0 0 10.8l4.01-3.1z" />
      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.44-3.44A11.97 11.97 0 0 0 12 0 12 12 0 0 0 1.28 6.6l4.01 3.1C6.23 6.86 8.88 4.75 12 4.75z" />
    </svg>
  );
}

function AppleMark() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M16.37 12.73c-.02-2.28 1.86-3.38 1.95-3.43a4.2 4.2 0 0 0-3.3-1.79c-1.4-.14-2.74.83-3.45.83-.72 0-1.81-.81-2.98-.79a4.42 4.42 0 0 0-3.73 2.27c-1.6 2.77-.41 6.86 1.14 9.1.76 1.1 1.66 2.33 2.84 2.29 1.14-.05 1.57-.74 2.95-.74 1.37 0 1.76.74 2.97.71 1.23-.02 2-1.11 2.75-2.22a9.8 9.8 0 0 0 1.25-2.57 3.97 3.97 0 0 1-2.39-3.66zM14.1 6.03A3.98 3.98 0 0 0 15.03 3a4.05 4.05 0 0 0-2.62 1.36 3.8 3.8 0 0 0-.96 2.92c1 .08 2.01-.5 2.65-1.25z" />
    </svg>
  );
}

/**
 * Google / Apple sign-in. Renders nothing until the provider credentials are
 * configured on the Convex deployment (see docs/SETUP.md) — the server reports
 * which providers are live via `auth:providers`.
 */
export function SocialButtons({
  callbackURL,
  onError,
}: {
  callbackURL: string;
  onError: (message: string) => void;
}) {
  const providers = useQuery(api.auth.providers);
  const [pending, setPending] = useState<"google" | "apple" | null>(null);

  if (!providers || (!providers.google && !providers.apple)) return null;

  async function go(provider: "google" | "apple") {
    setPending(provider);
    try {
      const { error } = await authClient.signIn.social({ provider, callbackURL });
      // On success the browser is redirected to the provider.
      if (error) {
        setPending(null);
        onError(authErrorMessage(error));
      }
    } catch {
      setPending(null);
      onError("Couldn't start sign-in — try again");
    }
  }

  return (
    <div className="space-y-2.5">
      {providers.google && (
        <Button
          variant="outline"
          fullWidth
          size="lg"
          loading={pending === "google"}
          onClick={() => go("google")}
          leftIcon={<GoogleMark />}
        >
          Continue with Google
        </Button>
      )}
      {providers.apple && (
        <Button
          variant="outline"
          fullWidth
          size="lg"
          loading={pending === "apple"}
          onClick={() => go("apple")}
          leftIcon={<AppleMark />}
        >
          Continue with Apple
        </Button>
      )}
      <div className="flex items-center gap-3 py-2 text-xs text-subtle">
        <span className="h-px flex-1 bg-border" />
        or
        <span className="h-px flex-1 bg-border" />
      </div>
    </div>
  );
}
