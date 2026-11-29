import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import { api } from "@/convex/_generated/api";
import { fetchAuthQuery } from "@/lib/auth-server";
import { Wordmark } from "@/components/ui/logo";
import { Badge } from "@/components/ui/badge";
import { buttonClassName } from "@/components/ui/button";
import { AdminNav } from "@/components/admin/admin-nav";
import { AdminRoleProvider } from "@/components/admin/admin-role";

/**
 * Admin-only area. Auth is required, and the admin allowlist is the gate — a
 * non-admin gets a 404, so the area's existence isn't advertised. The role
 * only shapes the UI; every Convex function re-checks it (requireAdmin /
 * requireOwner).
 */
export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const profile = await fetchAuthQuery(api.profiles.me);
  if (!profile) redirect("/login");
  const role = await fetchAuthQuery(api.admin.myRole);
  if (!role) notFound();

  return (
    <div className="min-h-dvh bg-surface-2 text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5 sm:px-8">
          <Link href="/home" aria-label="Mazi" className="flex items-center gap-2.5">
            <Wordmark size="sm" />
            <Badge variant="outline">Admin</Badge>
          </Link>
          <Link href="/home" className={buttonClassName({ variant: "ghost", size: "sm" })}>
            Back to app
          </Link>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl px-5 py-8 sm:px-8 sm:py-10">
        <AdminRoleProvider role={role}>
          <AdminNav />
          {children}
        </AdminRoleProvider>
      </main>
    </div>
  );
}
