// Lokasi file: app/dashboard/owner/page.tsx
import DashboardShell from "@/app/components/dashboard/DashboardShell";
import AccountManagerPanel from "@/app/components/dashboard/AccountManagerPanel";

export default function OwnerDashboardPage() {
  return (
    <DashboardShell
      expectedRole="owner"
      title="Pusat Kendali Owner"
      subtitle="Kelola seluruh akun pengguna, pembuatan PIN default, reset kata sandi, serta pantau operasional Lentera Bimbel."
    >
      <AccountManagerPanel currentRole="owner" />
    </DashboardShell>
  );
}