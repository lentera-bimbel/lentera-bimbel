// Lokasi file: app/components/ProgramsSection.tsx
import { Home, Laptop } from "lucide-react";
import { programsData } from "../data/programsData";
import ProgramFlipCard from "./ProgramFlipCard";

interface ProgramsSectionProps {
  onOpenFreeTrial: () => void;
}

export default function ProgramsSection({
  onOpenFreeTrial,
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
            Program & Harga Transparan
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy leading-tight">
            Pilih Program Belajar Sesuai Jenjang
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Klik tombol <strong className="text-navy">Lihat Harga</strong> pada
            setiap kartu untuk membalik kartu dan melihat rincian biaya paket
            secara langsung.
          </p>
        </div>

        {/* Info 2 Pilihan Metode Belajar (Sesuai Blueprint) */}
        <div className="max-w-4xl mx-auto mb-14 p-6 sm:p-7 rounded-2xl bg-white border border-navy/10 shadow-sm">
          <h3 className="font-heading text-lg font-bold text-navy text-center mb-5">
            Tersedia 2 Pilihan Metode Belajar:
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
                  Tentor datang langsung ke rumah siswa (khusus area Yogyakarta
                  dan sekitarnya).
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

        {/* Grid 6 Flip Card (3 Kolom Desktop / 1 Kolom Mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {programsData.map((program) => (
            <ProgramFlipCard
              key={program.id}
              program={program}
              onOpenFreeTrial={onOpenFreeTrial}
            />
          ))}
        </div>
      </div>
    </section>
  );
}