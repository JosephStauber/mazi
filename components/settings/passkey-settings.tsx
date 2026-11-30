"use client";

import { useState } from "react";
import { KeyRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PanelRow } from "@/components/ui/card";
import { useToast } from "@/components/ui/toast";
import { authClient, authErrorMessage } from "@/lib/auth-client";
import { errorMessage } from "@/lib/utils/errors";

/** List, add, and remove the passkeys on this account (rows inside a Panel). */
export function PasskeySettings() {
  const { toast } = useToast();
  const { data: passkeys, isPending } = authClient.useListPasskeys();
  const [adding, setAdding] = useState(false);
  const [removing, setRemoving] = useState<string | null>(null);

  async function addPasskey() {
    setAdding(true);
    try {
      const result = await authClient.passkey.addPasskey({
        name: `${navigator.platform || "Device"} passkey`,
      });
      if (result?.error) toast(authErrorMessage(result.error, "Passkey setup was cancelled"), "error");
      else toast("Passkey added — you can use it to log in.", "success");
    } catch (e) {
      toast(errorMessage(e), "error");
    } finally {
      setAdding(false);
    }
  }

  async function removePasskey(id: string) {
    setRemoving(id);
    try {
      const { error } = await authClient.passkey.deletePasskey({ id });
      if (error) toast(authErrorMessage(error), "error");
    } catch (e) {
      toast(errorMessage(e), "error");
    } finally {
      setRemoving(null);
    }
  }

  return (
    <>
      <PanelRow
        label="Passkeys"
        description="Log in with your fingerprint, face, or device PIN instead of a password."
      >
        <Button variant="outline" size="sm" loading={adding} onClick={addPasskey}>
          Add passkey
        </Button>
      </PanelRow>
      {!isPending &&
        passkeys?.map((pk) => (
          <div
            key={pk.id}
            className="flex items-center gap-3 border-b border-border bg-surface-2 px-4 py-2.5 last:border-b-0"
          >
            <KeyRound size={15} className="shrink-0 text-muted-foreground" aria-hidden />
            <div className="min-w-0 flex-1 text-[13px]">
              <span className="truncate text-foreground">{pk.name || "Passkey"}</span>
              <span className="ml-2 text-subtle">
                Added {new Date(pk.createdAt).toLocaleDateString()}
              </span>
            </div>
            <Button
              variant="ghost"
              size="xs"
              loading={removing === pk.id}
              onClick={() => removePasskey(pk.id)}
            >
              Remove
            </Button>
          </div>
        ))}
    </>
  );
}
