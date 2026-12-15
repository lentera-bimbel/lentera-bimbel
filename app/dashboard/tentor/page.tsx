// Lokasi file: app/dashboard/tentor/page.tsx
import DashboardShell from "@/app/components/dashboard/DashboardShell";

export default function TentorDashboardPage() {
  return (
    <DashboardShell
      expectedRole="tentor"
      title="Portal Tentor Lentera Bimbel"
      subtitle="Lihat jadwal mengajar, presensi sesi belajar, dan input laporan perkembangan belajar siswa."
    >
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 text-sm text-slate-600">
        Selamat datang di Portal Tentor. Daftar jadwal mengajar dan form laporan sesi akan tampil di sini.
      </div>
    </DashboardShell>
  );
}