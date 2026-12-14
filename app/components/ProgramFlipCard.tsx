// Lokasi file: app/components/ProgramFlipCard.tsx
"use client";

import { useState } from "react";
import { Check, RotateCw, ArrowLeft, Home, Laptop } from "lucide-react";
import { ProgramItem, LearningMethod } from "../data/programsData";

interface ProgramFlipCardProps {
  program: ProgramItem;
  onOpenFreeTrial: () => void;
}

export default function ProgramFlipCard({
  program,
  onOpenFreeTrial,
}: ProgramFlipCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [method, setMethod] = useState<LearningMethod>("visit");

  const activePricing = program.pricing || [];

  return (
    <div className="perspective-1000 h-[475px] sm:h-[460px] w-full">
      <div
        className={`relative w-full h-full transition-transform duration-700 transform-style-3d ${
          isFlipped ? "rotate-y-180" : ""
        }`}
      >
        {/* ================= SISI DEPAN KARTU ================= */}
        <div className="absolute inset-0 backface-hidden bg-white rounded-3xl border border-slate-200/80 shadow-md shadow-navy/5 flex flex-col overflow-hidden">
          {/* Header Kartu */}
          <div className="px-5 pt-4 pb-3 bg-gradient-to-r from-[#EEF4FF] to-white border-b border-slate-100">
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-navy/10 text-navy text-[11px] font-bold mb-1.5">
              {program.badge}
            </span>
            <h3 className="font-heading text-xl font-bold text-navy leading-tight">
              {program.name}
            </h3>
          </div>

          {/* Isi Kartu (Penjelasan & Daftar Fasilitas) */}
          <div className="px-5 py-3 flex-1 overflow-y-auto space-y-3">
            <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
              {program.description}
            </p>

            <div>
              <p className="text-[11px] font-bold text-navy uppercase tracking-wider mb-2">
                Fasilitas yang Didapatkan:
              </p>
              <ul className="space-y-1.5">
                {program.facilities.map((facility, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-xs text-slate-700 leading-snug"
                  >
                    <Check className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5" />
                    <span>{facility}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Tombol Aksi Sisi Depan */}
          <div className="p-4 pt-2.5 border-t border-slate-100 bg-slate-50/50 flex flex-col gap-2">
            <button
              onClick={() => setIsFlipped(true)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl border-2 border-navy text-navy hover:bg-navy hover:text-white font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
            >
              <RotateCw className="w-3.5 h-3.5" />
              <span>Lihat Harga</span>
            </button>
            <button
              onClick={onOpenFreeTrial}
              className="w-full px-4 py-2 rounded-xl bg-gold hover:bg-gold-hover text-white font-semibold text-xs sm:text-sm shadow-sm transition-colors cursor-pointer"
            >
              Klaim Free Trial
            </button>
          </div>
        </div>

        {/* ================= SISI BELAKANG KARTU ================= */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 bg-navy text-white rounded-3xl border border-navy-dark shadow-xl flex flex-col overflow-hidden">
          {/* Header Sisi Belakang */}
          <div className="px-5 pt-4 pb-3 border-b border-white/10">
            <p className="text-[11px] font-semibold text-gold uppercase tracking-wider">
              Daftar Biaya Transparan
            </p>
            <h3 className="font-heading text-xl font-bold text-white leading-tight mt-0.5">
              Program {program.name}
            </h3>
          </div>

          {/* Kontrol Pilihan Metode & Tabel Harga */}
          <div className="px-4 py-3 flex-1 overflow-y-auto space-y-3">
            {/* Tombol Pilihan Metode: Visit (DIY) | Online */}
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-white/10">
              <button
                onClick={() => setMethod("visit")}
                className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  method === "visit"
                    ? "bg-gold text-white shadow-sm"
                    : "text-slate-200 hover:text-white"
                }`}
              >
                <Home className="w-3.5 h-3.5" />
                <span>Visit (DIY)</span>
              </button>
              <button
                onClick={() => setMethod("online")}
                className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  method === "online"
                    ? "bg-gold text-white shadow-sm"
                    : "text-slate-200 hover:text-white"
                }`}
              >
                <Laptop className="w-3.5 h-3.5" />
                <span>Online</span>
              </button>
            </div>

            {/* Tabel Harga Dinamis (Harga Coret di Atas + Harga Fix di Bawah) */}
            <div className="rounded-xl bg-white text-slate-800 overflow-hidden shadow-sm">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#EEF4FF] text-navy text-[10px] font-bold uppercase">
                    <th className="py-2 px-2.5">Paket</th>
                    <th className="py-2 px-2">Sesi &amp; Masa</th>
                    <th className="py-2 px-2.5 text-right">
                      {method === "visit" ? "Visit (DIY)" : "Online"}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {activePricing.map((pkg) => {
                    const originalPrice =
                      method === "visit"
                        ? pkg.visitOriginalPrice
                        : pkg.onlineOriginalPrice;
                    const fixPrice =
                      method === "visit" ? pkg.visitPrice : pkg.onlinePrice;

                    return (
                      <tr key={pkg.name} className="hover:bg-slate-50">
                        <td className="py-2 px-2.5 font-heading font-bold text-navy">
                          {pkg.name}
                        </td>
                        <td className="py-2 px-2 text-slate-600">
                          <div className="font-semibold text-slate-800 leading-tight">
                            {pkg.sessions}
                          </div>
                          <div className="text-[10px] text-slate-500">
                            {pkg.validity}
                          </div>
                        </td>
                        <td className="py-2 px-2.5 text-right">
                          {originalPrice && (
                            <span className="block text-[10px] text-slate-400 line-through font-normal leading-tight">
                              {originalPrice}
                            </span>
                          )}
                          <span className="block font-heading font-bold text-navy text-xs leading-tight">
                            {fixPrice}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <p className="text-[10px] text-slate-300 leading-snug text-center">
              Harga transparan tanpa biaya tersembunyi. Tersedia 1x Free Trial.
            </p>
          </div>

          {/* Tombol Aksi Sisi Belakang */}
          <div className="p-4 pt-2.5 border-t border-white/10 bg-navy-dark/50 flex flex-col gap-2">
            <button
              onClick={onOpenFreeTrial}
              className="w-full px-4 py-2 rounded-xl bg-gold hover:bg-gold-hover text-white font-semibold text-xs sm:text-sm shadow-sm transition-colors cursor-pointer"
            >
              Klaim Free Trial
            </button>
            <button
              onClick={() => setIsFlipped(false)}
              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Kembali</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}