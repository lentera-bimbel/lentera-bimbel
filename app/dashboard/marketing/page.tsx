// Lokasi file: app/dashboard/marketing/page.tsx
import DashboardShell from "@/app/components/dashboard/DashboardShell";

export default function MarketingDashboardPage() {
  return (
    <DashboardShell
      expectedRole="marketing"
      title="Portal Divisi Marketing"
      subtitle="Pantau konversi pendaftar Free Trial, Kelas Bersama, dan efektivitas kampanye promo."
    >
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 text-sm text-slate-600">
        Selamat datang di Portal Marketing. Statistik pendaftar dan pengelolaan promo akan tampil di halaman ini.
      </div>
    </DashboardShell>
  );
}