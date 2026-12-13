// Lokasi file: app/components/TestimonialsSection.tsx
"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { testimonialsData } from "../data/landingData";

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-slide setiap 6 detik
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonialsData.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? testimonialsData.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonialsData.length);
  };

  const activeItem = testimonialsData[currentIndex];

  return (
    <section
      id="testimoni"
      className="relative py-20 lg:py-28 bg-[#F4F7FF] border-y border-navy/5 overflow-hidden scroll-mt-20"
    >
      {/* Aksen latar belakang */}
      <div className="absolute -top-20 left-10 w-64 h-64 bg-gold/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 right-10 w-72 h-72 bg-navy/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Bagian */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <span className="inline-block px-4 py-1 rounded-full bg-white border border-navy/10 text-gold text-xs font-bold uppercase tracking-wider shadow-xs">
            Testimoni
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy leading-tight">
            Cerita dari Orang Tua & Siswa
          </h2>
          <p className="text-base text-slate-600">
            Pengalaman belajar bersama tentor Lentera Bimbel dari berbagai jenjang.
          </p>
        </div>

        {/* Kartu Slideshow Utama */}
        <div className="relative bg-white rounded-3xl border border-slate-200/70 shadow-lg shadow-navy/5 p-8 sm:p-12">
          {/* Ikon Kutipan Besar */}
          <div className="w-12 h-12 rounded-2xl bg-gold/15 text-gold flex items-center justify-center mb-6">
            <Quote className="w-6 h-6" />
          </div>

          {/* Bintang Rating */}
          <div className="flex items-center gap-1 mb-4">
            {Array.from({ length: activeItem.rating }).map((_, idx) => (
              <Star
                key={idx}
                className="w-4 h-4 fill-gold text-gold"
              />
            ))}
          </div>

          {/* Isi Kutipan */}
          <blockquote className="text-lg sm:text-xl text-slate-700 leading-relaxed font-medium min-h-[110px]">
            &ldquo;{activeItem.quote}&rdquo;
          </blockquote>

          {/* Profil Pemberi Testimoni */}
          <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="font-heading font-bold text-navy text-base">
                {activeItem.name}
              </p>
              <p className="text-sm text-slate-500">{activeItem.role}</p>
            </div>
            <span className="inline-flex self-start sm:self-auto px-3.5 py-1.5 rounded-full bg-[#EEF4FF] text-navy text-xs font-semibold">
              {activeItem.program}
            </span>
          </div>
        </div>

        {/* Kontrol Navigasi Slideshow */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            onClick={prevSlide}
            aria-label="Testimoni sebelumnya"
            className="w-10 h-10 rounded-full bg-white border border-slate-200 text-navy hover:bg-navy hover:text-white flex items-center justify-center shadow-xs transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Indikator Titik */}
          <div className="flex items-center gap-2">
            {testimonialsData.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Lihat testimoni ${idx + 1}`}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  idx === currentIndex
                    ? "w-8 bg-gold"
                    : "w-2.5 bg-navy/20 hover:bg-navy/40"
                }`}
              />
            ))}
          </div>

          <button
            onClick={nextSlide}
            aria-label="Testimoni berikutnya"
            className="w-10 h-10 rounded-full bg-white border border-slate-200 text-navy hover:bg-navy hover:text-white flex items-center justify-center shadow-xs transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}