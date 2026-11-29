"use client";

import { useState } from "react";
import Link from "next/link";
import { useConvex, useQuery } from "convex/react";
import { ChevronRight, Download } from "lucide-react";
import { api } from "@/convex/_generated/api";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Modal, ModalActions } from "@/components/ui/modal";
import { Panel, PanelRow } from "@/components/ui/card";
import { ThemeSwitcher } from "@/components/ui/theme";
import { useToast } from "@/components/ui/toast";
import { LogOutIcon } from "@/components/ui/icon";
import { FormError } from "@/components/auth/auth-shell";
import { useViewer } from "@/components/providers/viewer";
import { authClient, authErrorMessage } from "@/lib/auth-client";
import { errorMessage } from "@/lib/utils/errors";
import { PasskeySettings } from "@/components/settings/passkey-settings";

function LinkRow({ href, label, description }: { href: string; label: string; description?: string }) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 border-b border-border px-4 py-3.5 transition-colors last:border-b-0 hover:bg-muted/50"
    >
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-foreground">{label}</p>
        {description && <p className="mt-0.5 text-[13px] text-muted-foreground">{description}</p>}
      </div>
      <ChevronRight size={16} className="shrink-0 text-subtle" aria-hidden />
    </Link>
  );
}

export function SettingsMenu() {
  const { toast } = useToast();
  const convex = useConvex();
  const viewer = useViewer();
  const email = useQuery(api.auth.myEmail);
  const [pwLoading, setPwLoading] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deletePassword, setDeletePassword] = useState("");
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  async function handlePasswordReset() {
    if (!email) return;
    setPwLoading(true);
    const { error } = await authClient.requestPasswordReset({
      email,
      redirectTo: "/reset-password",
    });
    setPwLoading(false);
    if (error) toast(authErrorMessage(error), "error");
    else toast("Check your email for a link to reset your password.", "success");
  }

  async function handleExport() {
    setExporting(true);
    try {
      const data = await convex.query(api.account.exportMyData);
      const blob = new Blob([JSON.stringify(data, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `mazi-data-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      toast("Your data is downloading", "success");
    } catch (e) {
      toast(errorMessage(e, "Couldn't export your data"), "error");
    } finally {
      setExporting(false);
    }
  }

  async function handleDelete() {
    setDeleting(true);
    setDeleteError(null);
    // Deleting the auth user fires the Convex trigger that erases every row
    // and file the account owns (convex/lib/accounts.ts), in one transaction.
    const { error } = await authClient.deleteUser(
      deletePassword ? { password: deletePassword } : {}
    );
    if (error) {
      setDeleting(false);
      setDeleteError(
        authErrorMessage(
          error,
          "Couldn't delete your account. Enter your password, or log in again and retry."
        )
      );
      return;
    }
    window.location.href = "/";
  }

  return (
    <div className="space-y-8 pt-6">
      <Panel>
        <Link
          href="/settings/profile"
          className="flex items-center gap-3.5 px-4 py-4 transition-colors hover:bg-muted/50"
        >
          <Avatar src={viewer.avatar_url} alt={viewer.username} size="md" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[15px] font-semibold text-foreground">{viewer.username}</p>
            <p className="text-[13px] text-muted-foreground">Edit photo, username, and bio</p>
          </div>
          <ChevronRight size={16} className="shrink-0 text-subtle" aria-hidden />
        </Link>
      </Panel>

      <Panel title="Appearance">
        <PanelRow label="Theme" description="System follows your device setting.">
          <ThemeSwitcher />
        </PanelRow>
      </Panel>

      <Panel title="Account">
        <PanelRow
          label="Email"
          description={
            <>
              <span className="break-all text-foreground">{email ?? "—"}</span>
              <span className="block">To change it, contact support.</span>
            </>
          }
        />
        <PanelRow label="Password" description="We'll email you a secure link to choose a new one.">
          <Button
            variant="outline"
            size="sm"
            loading={pwLoading}
            disabled={!email}
            onClick={handlePasswordReset}
          >
            Send reset link
          </Button>
        </PanelRow>
        <PasskeySettings />
      </Panel>

      <Panel title="Your data">
        <PanelRow
          label="Download your data"
          description="Your profile, posts, comments, and connections as a JSON file."
        >
          <Button
            variant="outline"
            size="sm"
            loading={exporting}
            onClick={handleExport}
            leftIcon={<Download size={14} aria-hidden />}
          >
            Download
          </Button>
        </PanelRow>
        <PanelRow
          label="Delete account"
          description="Permanently remove your account and everything you've posted."
        >
          <Button
            variant="outline"
            size="sm"
            className="text-danger hover:border-danger/40 hover:bg-danger/[0.06]"
            onClick={() => setConfirmDelete(true)}
          >
            Delete…
          </Button>
        </PanelRow>
      </Panel>

      <Panel title="Legal">
        <LinkRow href="/legal/privacy" label="Privacy Policy" />
        <LinkRow href="/legal/terms" label="Terms of Service" />
        <LinkRow href="/legal/guidelines" label="Community Guidelines" />
        <LinkRow href="/legal/cookies" label="Cookie Notice" />
      </Panel>

      <Button
        variant="outline"
        fullWidth
        leftIcon={<LogOutIcon size={15} />}
        onClick={async () => {
          await authClient.signOut();
          window.location.href = "/login";
        }}
      >
        Log out
      </Button>

      <Modal
        open={confirmDelete}
        onClose={() => !deleting && setConfirmDelete(false)}
        title="Delete your account?"
        description="This permanently removes your profile, posts, comments, likes, follows, and uploaded images. It can't be undone."
        hideClose
      >
        <div className="mt-5 space-y-3">
          <Input
            id="delete-password"
            type="password"
            label="Password"
            autoComplete="current-password"
            hint="Required unless you signed in within the last day."
            value={deletePassword}
            onChange={(e) => setDeletePassword(e.target.value)}
          />
          <FormError>{deleteError}</FormError>
        </div>
        <ModalActions>
          <Button
            variant="outline"
            onClick={() => setConfirmDelete(false)}
            disabled={deleting}
          >
            Cancel
          </Button>
          <Button variant="danger" loading={deleting} onClick={handleDelete}>
            Delete account
          </Button>
        </ModalActions>
      </Modal>
    </div>
  );
}
