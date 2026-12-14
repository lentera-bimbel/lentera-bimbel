// Lokasi file: app/components/AboutSection.tsx
import { Target, Compass, CheckCircle2 } from "lucide-react";

const missions = [
  "Mendampingi siswa memahami materi secara bertahap sesuai jenjang dan kemampuan masing-masing.",
  "Menghadirkan sistem evaluasi mandiri yang terukur untuk memetakan kemajuan belajar per bab.",
  "Memberikan transparansi penuh kepada orang tua melalui laporan perkembangan belajar yang rutin dan jelas.",
];

export default function AboutSection() {
  return (
    <section
      id="tentang"
      className="relative py-20 lg:py-28 bg-white overflow-hidden scroll-mt-20"
    >
      {/* Elemen Pendukung: Aksen lengkung halus di sudut */}
      <div className="absolute top-16 left-0 w-72 h-72 bg-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Kolom Kiri: Judul & Paragraf Pengantar */}
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold/10 text-navy text-xs font-bold uppercase tracking-wider">
              <Compass className="w-3.5 h-3.5 text-gold" />
              <span>Tentang Kami</span>
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy leading-tight">
              Mengapa Lentera Bimbel Hadir?
            </h2>

            {/* Garis aksen Gold */}
            <div className="w-16 h-1.5 rounded-full bg-gold" />

            <p className="text-base text-slate-600 leading-relaxed pt-1">
              Kami percaya setiap anak memiliki ritme belajarnya sendiri. Melalui
              pendampingan privat{" "}
              <strong className="font-semibold text-navy">
                Home Visit seluruh DIY maupun Kelas Online
              </strong>
              , fokus kami bukan sekadar mengejar angka atau menghafal rumus,
              melainkan membangun pemahaman konsep yang utuh agar siswa tenang
              dan percaya diri saat belajar mandiri.
            </p>

            <div className="pt-2 space-y-2.5 text-sm text-slate-700">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
                <span>Pendekatan 1-on-1 sesuai karakter belajar siswa</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
                <span>Melayani seluruh DIY (Jogja, Sleman, Bantul, Kulon Progo, Gunungkidul)</span>
              </div>
            </div>
          </div>

          {/* Kolom Kanan: Kartu Visi & Daftar Misi */}
          <div className="lg:col-span-7 space-y-6">
            {/* Kartu Visi (Gradien Navy + Aksen Gold) */}
            <div className="relative overflow-hidden p-7 sm:p-8 rounded-2xl bg-gradient-to-br from-navy to-navy-dark text-white shadow-lg shadow-navy/15">
              <div className="absolute -right-8 -bottom-8 w-36 h-36 bg-gold/15 rounded-full blur-2xl pointer-events-none" />
              <div className="relative">
                <div className="flex items-center gap-3 mb-3.5">
                  <div className="w-10 h-10 rounded-xl bg-gold/20 border border-gold/30 flex items-center justify-center text-gold">
                    <Target className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading text-xl font-bold">Visi Kami</h3>
                </div>
                <p className="text-slate-100 leading-relaxed text-base">
                  Menjadi ruang pendampingan belajar yang ramah, terukur, dan
                  dipercaya orang tua dalam menumbuhkan kemandirian serta
                  pemahaman akademik siswa.
                </p>
              </div>
            </div>

            {/* Kartu Misi (Latar hangat bernomor 01, 02, 03) */}
            <div className="p-7 sm:p-8 rounded-2xl bg-[#FFFDF7] border border-gold/25 shadow-xs">
              <h3 className="font-heading text-xl font-bold text-navy mb-5">
                Misi Kami
              </h3>
              <ul className="space-y-4">
                {missions.map((mission, index) => (
                  <li key={index} className="flex items-start gap-4">
                    <span className="font-heading text-xs font-bold text-navy bg-gold/20 w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                      0{index + 1}
                    </span>
                    <span className="text-slate-700 leading-relaxed text-sm sm:text-base">
                      {mission}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}