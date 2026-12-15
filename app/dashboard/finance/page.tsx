// Lokasi file: app/dashboard/finance/page.tsx
import DashboardShell from "@/app/components/dashboard/DashboardShell";

export default function FinanceDashboardPage() {
  return (
    <DashboardShell
      expectedRole="finance"
      title="Portal Divisi Finance"
      subtitle="Pencatatan pembayaran paket siswa, rekap honor tentor, dan laporan arus kas Lentera Bimbel."
    >
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 text-sm text-slate-600">
        Selamat datang di Portal Finance. Modul verifikasi pembayaran dan rekap honor siap ditambahkan di sini.
      </div>
    </DashboardShell>
  );
}