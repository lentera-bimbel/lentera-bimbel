// Lokasi file: app/components/ProgramsSection.tsx
import {
  Home,
  Laptop,
  Users,
  GraduationCap,
  CheckCircle2,
  ClipboardList,
} from "lucide-react";
import { programsData } from "../data/programsData";
import ProgramFlipCard from "./ProgramFlipCard";

interface ProgramsSectionProps {
  onOpenFreeTrial: () => void;
  onOpenSpecialClass: () => void;
}

export default function ProgramsSection({
  onOpenFreeTrial,
  onOpenSpecialClass,
}: ProgramsSectionProps) {
  return (
    <section
      id="program"
      className="py-20 lg:py-28 bg-gradient-to-b from-[#F8FAFF] to-white scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Bagian */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-10">
          <span className="inline-block px-4 py-1 rounded-full bg-gold/15 text-navy text-xs font-bold uppercase tracking-wider">
            Program &amp; Harga Transparan
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy leading-tight">
            Pilih Program Belajar Sesuai Jenjang
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Klik tombol <strong className="text-navy">Lihat Harga</strong> pada
            setiap kartu untuk melihat rincian biaya paket privat secara
            langsung.
          </p>
        </div>

        {/* Info 2 Pilihan Metode Belajar */}
        <div className="max-w-5xl mx-auto mb-12 p-6 sm:p-7 rounded-2xl bg-white border border-navy/10 shadow-sm">
          <h3 className="font-heading text-lg font-bold text-navy text-center mb-5">
            Tersedia 2 Pilihan Metode Belajar Privat:
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-start gap-3.5 p-4 rounded-xl bg-[#EEF4FF]/70 border border-navy/10">
              <div className="w-10 h-10 rounded-xl bg-navy text-gold flex items-center justify-center shrink-0">
                <Home className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-heading font-bold text-navy text-sm sm:text-base">
                  Visit (Tatap Muka)
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                  Tentor datang langsung ke rumah siswa (area seluruh DIY).
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 p-4 rounded-xl bg-[#FFFBEB]/80 border border-gold/25">
              <div className="w-10 h-10 rounded-xl bg-gold text-white flex items-center justify-center shrink-0">
                <Laptop className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-heading font-bold text-navy text-sm sm:text-base">
                  Online (Daring)
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                  Belajar interaktif dari seluruh Indonesia melalui Google Meet
                  atau Zoom.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Grid 4 Flip Card Privat (2 Kolom Simetris Desktop / 1 Kolom Mobile) */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-7">
          {programsData.map((program) => (
            <ProgramFlipCard
              key={program.id}
              program={program}
              onOpenFreeTrial={onOpenFreeTrial}
            />
          ))}
        </div>

        {/* Bagian Penjelasan Program Khusus & Kelas Bersama (TKA & Lentera Kampus) */}
        <div className="max-w-5xl mx-auto mt-12 p-6 sm:p-8 rounded-3xl bg-[#F4F7FF] border border-navy/10 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-navy/10">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-navy text-gold text-xs font-bold uppercase tracking-wider">
                <Users className="w-3.5 h-3.5" />
                <span>Program Khusus &amp; Kelas Bersama</span>
              </span>
              <h3 className="font-heading text-2xl font-bold text-navy">
                Persiapan TKA &amp; Seleksi Masuk Kampus (UTBK/SNBT)
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl">
                Untuk siswa privat reguler{" "}
                <strong>Kelas 6 SD, 9 SMP, dan 12 SMA/SMK</strong>, materi
                persiapan TKA maupun UTBK/SNBT{" "}
                <strong className="text-navy">sudah otomatis termasuk</strong>{" "}
                di dalam sesi privat. Selain itu, kami juga membuka{" "}
                <strong className="text-navy">Kelas Bersama (Kelompok)</strong>{" "}
                dengan jadwal batch khusus:
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenSpecialClass}
              className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-navy hover:bg-navy-dark text-white font-semibold text-xs sm:text-sm shadow-sm transition-colors cursor-pointer"
            >
              <ClipboardList className="w-4 h-4 text-gold" />
              <span>Daftar Kelas Bersama</span>
            </button>
          </div>

          {/* 2 Kartu Penjelasan Program Khusus */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Penjelasan Intensif TKA */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-gold/15 text-navy text-xs font-bold">
                  Jenjang SD / SMP / SMA
                </span>
                <GraduationCap className="w-5 h-5 text-gold" />
              </div>
              <h4 className="font-heading text-lg font-bold text-navy">
                Intensif TKA (Kelas Bersama)
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Kelas kelompok terarah untuk menghadapi Tes Kemampuan Akademik
                (TKA) dengan pemetaan awal dan latihan bertahap.
              </p>
              <ul className="space-y-1.5 pt-1 text-xs text-slate-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <span>Pemetaan kemampuan awal &amp; penguatan konsep</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <span>Simulasi tryout berkala &amp; bedah strategi soal</span>
                </li>
              </ul>
            </div>

            {/* Penjelasan Lentera Kampus */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-navy/10 text-navy text-xs font-bold">
                  Kelas 12 &amp; Gap Year
                </span>
                <GraduationCap className="w-5 h-5 text-navy" />
              </div>
              <h4 className="font-heading text-lg font-bold text-navy">
                Lentera Kampus (Kelas Bersama)
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Pendampingan intensif persiapan UTBK/SNBT dan ujian mandiri PTN
                dalam kelompok belajar yang suportif dan terukur.
              </p>
              <ul className="space-y-1.5 pt-1 text-xs text-slate-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <span>Fokus TPS, Penalaran Matematika &amp; Literasi</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <span>Evaluasi progres tryout &amp; diskusi target jurusan</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}