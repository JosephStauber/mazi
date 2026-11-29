"use client";

import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { Wordmark } from "@/components/ui/logo";
import { buttonClassName } from "@/components/ui/button";

export function ReservedHeader() {
  return (
    <header className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
      <Link href="/welcome" aria-label="Mazi">
        <Wordmark />
      </Link>
      <button
        type="button"
        onClick={async () => {
          await authClient.signOut();
          window.location.href = "/";
        }}
        className={buttonClassName({ variant: "ghost", size: "sm" })}
      >
        Log out
      </button>
    </header>
  );
}
