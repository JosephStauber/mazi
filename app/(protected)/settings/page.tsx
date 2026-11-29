import { SettingsMenu } from "@/components/settings/settings-menu";
import { PageHeader } from "@/components/nav/page-header";

export default function SettingsPage() {
  return (
    <div>
      <PageHeader title="Settings" />
      <SettingsMenu />
    </div>
  );
}
