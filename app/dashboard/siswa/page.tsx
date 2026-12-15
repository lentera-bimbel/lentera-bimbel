// Lokasi file: app/dashboard/siswa/page.tsx
import DashboardShell from "@/app/components/dashboard/DashboardShell";

export default function SiswaDashboardPage() {
  return (
    <DashboardShell
      expectedRole="siswa"
      title="Portal Belajar Siswa"
      subtitle="Pantau jadwal les privat, sisa kuota sesi belajar, dan catatan perkembangan dari tentor."
    >
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 text-sm text-slate-600">
        Selamat belajar bersama Lentera Bimbel! Informasi jadwal dan progres belajarmu akan tampil di halaman ini.
      </div>
    </DashboardShell>
  );
}