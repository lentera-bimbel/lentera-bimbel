// Lokasi file: app/components/CareerBanner.tsx
import { Briefcase, ArrowRight } from "lucide-react";

interface CareerBannerProps {
  onOpenCareer: () => void;
}

export default function CareerBanner({ onOpenCareer }: CareerBannerProps) {
  return (
    <section className="py-12 lg:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-navy via-navy to-navy-dark p-8 sm:p-12 lg:p-14 text-white shadow-xl shadow-navy/15">
          {/* Elemen Dekoratif */}
          <div className="absolute -right-16 -top-16 w-64 h-64 bg-gold/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -left-12 -bottom-16 w-56 h-56 border border-white/10 rounded-full pointer-events-none" />

          <div className="relative flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-gold text-xs font-bold uppercase tracking-wider">
                <Briefcase className="w-3.5 h-3.5" />
                <span>Bergabung Bersama Kami</span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight">
                Punya Semangat Mengajar? Jadilah Bagian dari Tentor Lentera
                Bimbel.
              </h2>
              <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                Kami membuka kesempatan bagi mahasiswa maupun lulusan terbaik
                yang ramah, sabar, dan peduli pada perkembangan belajar siswa
                (Home Visit seluruh DIY maupun Online).
              </p>
            </div>

            <div className="shrink-0 w-full lg:w-auto">
              <button
                onClick={onOpenCareer}
                className="w-full lg:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-gold hover:bg-gold-hover text-white font-semibold text-base shadow-md transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Daftar Jadi Tentor</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}