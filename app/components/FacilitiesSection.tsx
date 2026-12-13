// Lokasi file: app/components/FacilitiesSection.tsx
import {
  MessageCircle,
  Layers,
  FileText,
  ClipboardCheck,
  BarChart3,
  CalendarClock,
} from "lucide-react";

const facilities = [
  {
    title: "Tanya PR Malam (19.00-22.00 WIB)",
    description:
      "Layanan konsultasi tugas sekolah di jam belajar malam saat siswa menemui kesulitan belajar mandiri.",
    icon: MessageCircle,
  },
  {
    title: "Modul & Media Belajar Bertingkat",
    description:
      "Materi dan media belajar disusun khusus menyesuaikan jenjang serta kurikulum siswa agar mudah dicerna.",
    icon: Layers,
  },
  {
    title: "Ringkasan Materi Praktis",
    description:
      "Catatan inti per bab untuk membantu siswa mengulang pelajaran secara efektif sebelum evaluasi.",
    icon: FileText,
  },
  {
    title: "Bank Soal, Kuis & Latihan UTS/UAS",
    description:
      "Akses bank soal sesuai jenjang, kuis evaluasi berjenjang, serta paket latihan persiapan UTS dan UAS.",
    icon: ClipboardCheck,
  },
  {
    title: "Laporan Perkembangan Belajar",
    description:
      "Rekap berkala bagi orang tua mengenai kehadiran, penguasaan materi, dan catatan perkembangan dari tentor.",
    icon: BarChart3,
  },
  {
    title: "Jadwal Fleksibel & Terkelola",
    description:
      "Pengaturan jadwal belajar dan mekanisme penyesuaian jadwal (reschedule) yang rapi bersama tentor.",
    icon: CalendarClock,
  },
];

export default function FacilitiesSection() {
  return (
    <section
      id="fasilitas"
      className="relative py-20 lg:py-28 bg-gradient-to-b from-navy via-navy to-navy-dark text-white overflow-hidden scroll-mt-20"
    >
      {/* Elemen Pendukung: Cahaya dekoratif & lingkaran garis tipis */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-gold/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-80 h-80 border border-white/10 rounded-full pointer-events-none" />
      <div className="absolute -top-20 -right-20 w-72 h-72 border border-gold/15 rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Bagian */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-14">
          <span className="inline-block px-4 py-1 rounded-full bg-white/10 border border-white/15 text-gold text-xs font-bold uppercase tracking-wider">
            Fasilitas & Ekosistem Belajar
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white leading-tight">
            Fasilitas Pendukung Belajar Menyeluruh
          </h2>
          <p className="text-base text-slate-200 leading-relaxed">
            Setiap program dilengkapi perangkat belajar terstruktur yang
            disesuaikan dengan tingkatan siswa.
          </p>
        </div>

        {/* Grid 6 Kartu Fasilitas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {facilities.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="group relative p-7 rounded-2xl bg-white text-slate-800 shadow-lg shadow-black/10 hover:-translate-y-1 transition-all overflow-hidden"
              >
                {/* Garis aksen Gold di bagian atas kartu saat disentuh */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-navy via-gold to-gold opacity-80 group-hover:opacity-100" />

                <div className="w-12 h-12 rounded-xl bg-[#EEF4FF] text-navy flex items-center justify-center mb-5 group-hover:bg-gold group-hover:text-white transition-colors">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-heading text-lg font-bold text-navy mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}