// Lokasi file: app/components/ProgramFlipCard.tsx
"use client";

import { useState } from "react";
import { Check, RotateCw, ArrowLeft, Home, Laptop } from "lucide-react";
import {
  ProgramItem,
  LearningMethod,
  TkaLevel,
} from "../data/programsData";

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
  const [tkaLevel, setTkaLevel] = useState<TkaLevel>("SD");

  const activePricing =
    program.hasLevelSelector && program.pricingByLevel
      ? program.pricingByLevel[tkaLevel]
      : program.pricing || [];

  return (
    <div className="perspective-1000 h-[620px] sm:h-[600px] w-full">
      <div
        className={`relative w-full h-full transition-transform duration-700 transform-style-3d ${
          isFlipped ? "rotate-y-180" : ""
        }`}
      >
        {/* ================= SISI DEPAN KARTU ================= */}
        <div className="absolute inset-0 backface-hidden bg-white rounded-3xl border border-slate-200/80 shadow-md shadow-navy/5 flex flex-col overflow-hidden">
          {/* Header Kartu */}
          <div className="px-6 pt-6 pb-4 bg-gradient-to-r from-[#EEF4FF] to-white border-b border-slate-100">
            <span className="inline-block px-3 py-1 rounded-full bg-navy/10 text-navy text-xs font-bold mb-2">
              {program.badge}
            </span>
            <h3 className="font-heading text-2xl font-bold text-navy">
              {program.name}
            </h3>
          </div>

          {/* Isi Kartu (Penjelasan & Daftar Fasilitas) */}
          <div className="px-6 py-4 flex-1 overflow-y-auto space-y-4">
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {program.description}
            </p>

            <div>
              <p className="text-xs font-bold text-navy uppercase tracking-wider mb-2.5">
                Fasilitas yang Didapatkan:
              </p>
              <ul className="space-y-2">
                {program.facilities.map((facility, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-xs sm:text-[13px] text-slate-700 leading-snug"
                  >
                    <Check className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                    <span>{facility}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Tombol Aksi Sisi Depan */}
          <div className="p-5 pt-3 border-t border-slate-100 bg-slate-50/50 flex flex-col gap-2.5">
            <button
              onClick={() => setIsFlipped(true)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border-2 border-navy text-navy hover:bg-navy hover:text-white font-semibold text-sm transition-colors cursor-pointer"
            >
              <RotateCw className="w-4 h-4" />
              <span>Lihat Harga</span>
            </button>
            <button
              onClick={onOpenFreeTrial}
              className="w-full px-4 py-2.5 rounded-xl bg-gold hover:bg-gold-hover text-white font-semibold text-sm shadow-sm transition-colors cursor-pointer"
            >
              Klaim Free Trial
            </button>
          </div>
        </div>

        {/* ================= SISI BELAKANG KARTU ================= */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 bg-navy text-white rounded-3xl border border-navy-dark shadow-xl flex flex-col overflow-hidden">
          {/* Header Sisi Belakang */}
          <div className="px-6 pt-6 pb-4 border-b border-white/10">
            <p className="text-xs font-semibold text-gold uppercase tracking-wider">
              Daftar Biaya Transparan
            </p>
            <h3 className="font-heading text-2xl font-bold text-white mt-0.5">
              Program {program.name}
            </h3>
          </div>

          {/* Kontrol Pilihan Metode & Jenjang (Khusus TKA) + Tabel Harga */}
          <div className="px-5 py-4 flex-1 overflow-y-auto space-y-4">
            {/* Tombol Pilihan Metode: Visit (Jogja) | Online */}
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-white/10">
              <button
                onClick={() => setMethod("visit")}
                className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  method === "visit"
                    ? "bg-gold text-white shadow-sm"
                    : "text-slate-200 hover:text-white"
                }`}
              >
                <Home className="w-3.5 h-3.5" />
                <span>Visit (Jogja)</span>
              </button>
              <button
                onClick={() => setMethod("online")}
                className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  method === "online"
                    ? "bg-gold text-white shadow-sm"
                    : "text-slate-200 hover:text-white"
                }`}
              >
                <Laptop className="w-3.5 h-3.5" />
                <span>Online</span>
              </button>
            </div>

            {/* Pemilih Jenjang Khusus Intensif TKA: [ SD ] [ SMP ] [ SMA ] */}
            {program.hasLevelSelector && (
              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold text-slate-300 uppercase tracking-wider">
                  Pilih Jenjang TKA:
                </p>
                <div className="grid grid-cols-3 gap-1.5">
                  {(["SD", "SMP", "SMA"] as TkaLevel[]).map((level) => (
                    <button
                      key={level}
                      onClick={() => setTkaLevel(level)}
                      className={`py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                        tkaLevel === level
                          ? "bg-white text-navy border-white shadow-xs"
                          : "bg-white/5 text-slate-200 border-white/15 hover:bg-white/10"
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Tabel Harga Dinamis */}
            <div className="rounded-2xl bg-white text-slate-800 overflow-hidden shadow-sm">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#EEF4FF] text-navy text-[11px] font-bold uppercase">
                    <th className="py-2.5 px-3">Paket</th>
                    <th className="py-2.5 px-2">Sesi & Masa</th>
                    <th className="py-2.5 px-3 text-right">
                      {method === "visit" ? "Visit (Jogja)" : "Online"}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {activePricing.map((pkg) => (
                    <tr key={pkg.name} className="hover:bg-slate-50">
                      <td className="py-3 px-3 font-heading font-bold text-navy">
                        {pkg.name}
                      </td>
                      <td className="py-3 px-2 text-slate-600">
                        <div className="font-semibold text-slate-800">
                          {pkg.sessions}
                        </div>
                        <div className="text-[11px] text-slate-500">
                          {pkg.validity}
                        </div>
                      </td>
                      <td className="py-3 px-3 text-right font-heading font-bold text-navy text-[11px] sm:text-xs">
                        {method === "visit" ? pkg.visitPrice : pkg.onlinePrice}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-[11px] text-slate-300 leading-relaxed text-center">
              Harga dasar transparan tanpa biaya tersembunyi. Tersedia 1x Free
              Trial di awal sebelum memilih paket.
            </p>
          </div>

          {/* Tombol Aksi Sisi Belakang */}
          <div className="p-5 pt-3 border-t border-white/10 bg-navy-dark/50 flex flex-col gap-2.5">
            <button
              onClick={onOpenFreeTrial}
              className="w-full px-4 py-2.5 rounded-xl bg-gold hover:bg-gold-hover text-white font-semibold text-sm shadow-sm transition-colors cursor-pointer"
            >
              Klaim Free Trial
            </button>
            <button
              onClick={() => setIsFlipped(false)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Kembali</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}