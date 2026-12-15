// Lokasi file: app/dashboard/admin/page.tsx
import DashboardShell from "@/app/components/dashboard/DashboardShell";
import AccountManagerPanel from "@/app/components/dashboard/AccountManagerPanel";

export default function AdminDashboardPage() {
  return (
    <DashboardShell
      expectedRole="admin"
      title="Portal Administrasi & Pendaftaran"
      subtitle="ACC pendaftar baru, buat akun siswa/tentor, dan kirimkan PIN sementara ke pengguna."
    >
      <AccountManagerPanel currentRole="admin" />
    </DashboardShell>
  );
}