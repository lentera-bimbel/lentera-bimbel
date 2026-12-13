// Lokasi file: app/components/HeroSection.tsx
import {
  ArrowRight,
  Sparkles,
  Image as ImageIcon,
  MapPin,
  Clock,
} from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#EEF4FF] via-[#F8FAFF] to-[#FFFBEB]/60 pt-14 pb-20 lg:pt-20 lg:pb-28 border-b border-navy/5">
      {/* Elemen Pendukung: Pola titik halus & pendaran gradien Navy-Gold */}
      <div
        className="absolute inset-0 opacity-[0.35] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(#1E3A8A 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-gold/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-navy/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Kolom Kiri: Copywriting Utama */}
          <div className="lg:col-span-7 space-y-6">
            {/* Label Kecil */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-navy/15 text-navy text-sm font-semibold shadow-xs">
              <Sparkles className="w-4 h-4 text-gold" />
              <span>Bimbel Ramah dan Berprestasi</span>
            </div>

            {/* Headline */}
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-[54px] font-bold text-navy leading-[1.15] tracking-tight">
              Belajar Memahami, Bertumbuh dengan{" "}
              <span className="relative inline-block">
                <span className="relative z-10">Percaya Diri.</span>
                <span className="absolute bottom-1.5 left-0 w-full h-3 bg-gold/30 -z-0 rounded-full" />
              </span>
            </h1>

            {/* Sub-headline */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              Pendampingan belajar yang membantu siswa memahami pelajaran,
              mengembangkan kemampuan, dan mempersiapkan langkah akademik
              berikutnya.
            </p>

            {/* Tombol Aksi */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <a
                href="#program"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gold hover:bg-gold-hover text-white font-semibold text-base shadow-md shadow-gold/20 transition-all hover:-translate-y-0.5"
              >
                <span>Lihat Program & Harga</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#tentang"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-white border-2 border-navy text-navy hover:bg-navy hover:text-white font-semibold text-base transition-colors"
              >
                Kenali Lentera Bimbel
              </a>
            </div>
          </div>

          {/* Kolom Kanan: Visual Pendukung + Kartu Aksen Mengambang */}
          <div className="lg:col-span-5 relative">
            {/* Aksen bingkai dekoratif di belakang gambar */}
            <div className="absolute -inset-3 bg-gradient-to-tr from-navy/10 via-transparent to-gold/20 rounded-[2rem] -rotate-2 pointer-events-none" />

            <div className="relative aspect-[4/3] w-full rounded-3xl bg-white border-2 border-dashed border-navy/20 flex flex-col items-center justify-center p-8 text-center shadow-lg shadow-navy/5">
              <div className="w-16 h-16 rounded-2xl bg-[#EEF4FF] flex items-center justify-center mb-4">
                <ImageIcon className="w-8 h-8 text-navy" />
              </div>
              <p className="font-heading font-semibold text-navy text-base">
                [Ilustrasi Siswa / Foto Kegiatan Belajar yang Hangat]
              </p>
              <p className="text-xs text-slate-500 mt-2 max-w-xs">
                Nanti tinggal taruh file foto/ilustrasi di folder{" "}
                <code className="bg-slate-100 px-1.5 py-0.5 rounded text-navy">
                  public/images/
                </code>{" "}
                dan tampilkan di sini.
              </p>
            </div>

            {/* Elemen Pendukung 1: Info Metode (Kiri Bawah) */}
            <div className="hidden sm:flex items-center gap-2.5 absolute -bottom-5 -left-4 bg-white px-4 py-3 rounded-2xl shadow-lg shadow-navy/10 border border-slate-100">
              <div className="w-9 h-9 rounded-xl bg-navy/10 text-navy flex items-center justify-center">
                <MapPin className="w-4 h-4" />
              </div>
              <div className="text-left">
                <p className="text-xs font-bold text-navy leading-tight">
                  Visit Jogja & Online
                </p>
                <p className="text-[11px] text-slate-500">
                  Seluruh Indonesia
                </p>
              </div>
            </div>

            {/* Elemen Pendukung 2: Info Tanya PR (Kanan Atas) */}
            <div className="hidden sm:flex items-center gap-2.5 absolute -top-4 -right-3 bg-navy text-white px-4 py-2.5 rounded-2xl shadow-lg shadow-navy/20">
              <Clock className="w-4 h-4 text-gold" />
              <span className="text-xs font-semibold">
                Tanya PR 19.00–22.00 WIB
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}