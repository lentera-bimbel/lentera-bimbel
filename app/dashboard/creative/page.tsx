// Lokasi file: app/dashboard/creative/page.tsx
import DashboardShell from "@/app/components/dashboard/DashboardShell";

export default function CreativeDashboardPage() {
  return (
    <DashboardShell
      expectedRole="creative"
      title="Portal Divisi Creative"
      subtitle="Kelola aset visual banner promo, materi publikasi, dan kebutuhan desain Lentera Bimbel."
    >
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 text-sm text-slate-600">
        Selamat datang di Portal Creative. Ruang pengelolaan materi visual dan banner akan tampil di sini.
      </div>
    </DashboardShell>
  );
}