"use client";

// Lokasi file: app/components/HeroSection.tsx
import { useState } from "react";
import {
  ArrowRight,
  Sparkles,
  MapPin,
  Clock,
  Home,
  Award,
  FileCheck2,
  MessageSquareText,
  Image as ImageIcon,
} from "lucide-react";

export default function HeroSection() {
  const [imgError, setImgError] = useState(false);

  const heroHighlights = [
    {
      icon: Home,
      title: "Home Visit DIY",
      desc: "Tentor datang ke rumah",
    },
    {
      icon: Award,
      title: "Tentor Terpilih",
      desc: "Ramah & berpengalaman",
    },
    {
      icon: FileCheck2,
      title: "Laporan Belajar",
      desc: "Evaluasi rutin ke wali",
    },
    {
      icon: MessageSquareText,
      title: "Tanya PR Malam",
      desc: "Pendampingan via WA",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#EEF4FF] via-[#F8FAFF] to-white pt-12 pb-16 lg:pt-20 lg:pb-24 border-b border-navy/10">
      {/* Elemen Pendukung: Pola titik halus & pendaran gradien Navy-Gold */}
      <div
        className="absolute inset-0 opacity-[0.25] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#1E3A8A 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-gold/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-navy/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Kolom Kiri: Copywriting Utama & 4 Keunggulan */}
          <div className="lg:col-span-6 space-y-6">
            {/* Label Kecil */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-navy/15 text-navy text-xs sm:text-sm font-semibold shadow-xs">
              <Sparkles className="w-4 h-4 text-gold" />
              <span>Bimbel Privat Home Visit DIY &amp; Online</span>
            </div>

            {/* Headline */}
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-[50px] font-bold text-navy leading-[1.15] tracking-tight">
              Belajar Memahami,{" "}
              <span className="text-gold">Bertumbuh</span> dengan Percaya Diri.
            </h1>

            {/* Sub-headline */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Pendampingan belajar privat dengan sistem{" "}
              <strong className="font-semibold text-navy">
                Home Visit (guru datang ke rumah)
              </strong>{" "}
              untuk seluruh area DIY maupun{" "}
              <strong className="font-semibold text-navy">
                Kelas Online Interaktif
              </strong>{" "}
              se-Indonesia.
            </p>

            {/* Tombol Aksi */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <a
                href="#program"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-navy hover:bg-navy/90 text-white font-semibold text-base shadow-md shadow-navy/20 transition-all hover:-translate-y-0.5"
              >
                <span>Lihat Program &amp; Harga</span>
                <ArrowRight className="w-4 h-4 text-gold" />
              </a>
              <a
                href="#tentang"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-white border border-navy/20 text-navy hover:border-navy hover:bg-[#EEF4FF]/60 font-semibold text-base transition-colors"
              >
                Kenali Lentera Bimbel
              </a>
            </div>

            {/* Strip 4 Ikon Keunggulan */}
            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-navy/10">
              {heroHighlights.map((item) => {
                const IconComponent = item.icon;
                return (
                  <div key={item.title} className="flex items-start gap-2.5">
                    <div className="w-9 h-9 rounded-lg bg-white border border-navy/10 text-navy flex items-center justify-center shrink-0 shadow-xs">
                      <IconComponent className="w-4 h-4 text-gold" />
                    </div>
                    <div>
                      <p className="font-heading font-bold text-xs sm:text-sm text-navy leading-tight">
                        {item.title}
                      </p>
                      <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Kolom Kanan: Foto Utama Rasio 16:9 + Kartu Info Mengambang */}
          <div className="lg:col-span-6 relative">
            {/* Aksen bingkai dekoratif di belakang gambar */}
            <div className="absolute -inset-3 bg-gradient-to-tr from-navy/15 via-transparent to-gold/25 rounded-[2rem] -rotate-2 pointer-events-none" />

            <div className="relative aspect-video w-full rounded-3xl overflow-hidden bg-white border-4 border-white shadow-xl shadow-navy/10">
              {!imgError ? (
                <img
                  src="/images/hero-lentera.jpeg"
                  alt="Siswa Lentera Bimbel jenjang TK, SD, SMP, dan SMA"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full bg-[#F8FAFF] border-2 border-dashed border-navy/20 rounded-2xl flex flex-col items-center justify-center p-6 text-center">
                  <div className="w-14 h-14 rounded-2xl bg-[#EEF4FF] flex items-center justify-center mb-3">
                    <ImageIcon className="w-7 h-7 text-navy" />
                  </div>
                  <p className="font-heading font-semibold text-navy text-sm">
                    Foto Utama Belum Ditemukan
                  </p>
                  <p className="text-xs text-slate-500 mt-1.5 max-w-xs leading-relaxed">
                    Pastikan file foto sudah disimpan di{" "}
                    <code className="bg-white px-1.5 py-0.5 rounded border border-slate-200 text-navy">
                      public/images/hero-lentera.jpg
                    </code>
                  </p>
                </div>
              )}
            </div>

            {/* Elemen Pendukung 1: Info Metode (Kiri Bawah) */}
            <div className="hidden sm:flex items-center gap-2.5 absolute -bottom-6 -left-3 bg-white px-4 py-3 rounded-2xl shadow-lg shadow-navy/10 border border-slate-100">
              <div className="w-9 h-9 rounded-xl bg-navy/10 text-navy flex items-center justify-center">
                <MapPin className="w-4 h-4" />
              </div>
              <div className="text-left">
                <p className="text-xs font-bold text-navy leading-tight">
                  Home Visit Seluruh DIY
                </p>
                <p className="text-[11px] text-slate-500">
                  &amp; Online Se-Indonesia
                </p>
              </div>
            </div>

            {/* Elemen Pendukung 2: Info Tanya PR (Kanan Atas) */}
            <div className="hidden sm:flex items-center gap-2.5 absolute -top-5 -right-2 bg-navy text-white px-4 py-2.5 rounded-2xl shadow-lg shadow-navy/20">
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