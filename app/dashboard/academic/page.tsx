// Lokasi file: app/dashboard/academic/page.tsx
import DashboardShell from "@/app/components/dashboard/DashboardShell";

export default function AcademicDashboardPage() {
  return (
    <DashboardShell
      expectedRole="academic"
      title="Portal Divisi Academic"
      subtitle="Pengelolaan kurikulum, pemetaan tentor, modul belajar, dan evaluasi perkembangan akademik siswa."
    >
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 text-sm text-slate-600">
        Selamat datang di ruang kerja Divisi Academic. Modul penjadwalan dan evaluasi siswa siap dikembangkan pada tahap berikutnya.
      </div>
    </DashboardShell>
  );
}