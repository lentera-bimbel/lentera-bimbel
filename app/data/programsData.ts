// Lokasi file: app/data/programsData.ts

export type LearningMethod = "visit" | "online";
export type TkaLevel = "SD" | "SMP" | "SMA";

export interface PricingTier {
  name: string;
  sessions: string;
  validity: string;
  visitOriginalPrice?: string;
  visitPrice: string;
  onlineOriginalPrice?: string;
  onlinePrice: string;
}

export interface ProgramItem {
  id: string;
  badge: string;
  name: string;
  description: string;
  facilities: string[];
  pricing: PricingTier[];
}

function formatRupiah(amount: number): string {
  return `Rp ${Math.round(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`;
}

function buildPricing(
  visitPerSession: number,
  onlinePerSession: number,
  durationMinutes = 90
): PricingTier[] {
  const visit4 = visitPerSession * 4;
  const online4 = onlinePerSession * 4;

  const visit8Normal = visitPerSession * 8;
  const online8Normal = onlinePerSession * 8;

  const visit12Normal = visitPerSession * 12;
  const online12Normal = onlinePerSession * 12;

  return [
    {
      name: "Paket 4 Sesi",
      sessions: `4 Sesi @${durationMinutes} menit`,
      validity: "Maks. 30 hari",
      visitOriginalPrice: "",
      visitPrice: formatRupiah(visit4),
      onlineOriginalPrice: "",
      onlinePrice: formatRupiah(online4),
    },
    {
      name: "Paket 8 Sesi",
      sessions: `8 Sesi @${durationMinutes} menit`,
      validity: "Maks. 45 hari",
      visitOriginalPrice: formatRupiah(visit8Normal),
      visitPrice: formatRupiah(visit8Normal * 0.9),
      onlineOriginalPrice: formatRupiah(online8Normal),
      onlinePrice: formatRupiah(online8Normal * 0.9),
    },
    {
      name: "Paket 12 Sesi",
      sessions: `12 Sesi @${durationMinutes} menit`,
      validity: "Maks. 45 hari",
      visitOriginalPrice: formatRupiah(visit12Normal),
      visitPrice: formatRupiah(visit12Normal * 0.8),
      onlineOriginalPrice: formatRupiah(online12Normal),
      onlinePrice: formatRupiah(online12Normal * 0.8),
    },
  ];
}

export const programsData: ProgramItem[] = [
  {
    id: "calistung",
    badge: "PAUD / TK",
    name: "Calistung",
    description:
      "Pendampingan membaca, menulis, dan berhitung dasar dengan pendekatan ramah anak, sabar, dan menyenangkan tanpa tekanan.",
    facilities: [
      "Media belajar visual & aktivitas interaktif",
      "Modul latihan bertahap sesuai usia anak",
      "Laporan perkembangan belajar ke orang tua",
      "Jadwal fleksibel menyesuaikan ritme anak",
    ],
    pricing: buildPricing(80000, 70000, 60),
  },
  {
    id: "reguler-sd",
    badge: "Kelas 1 – 6 SD",
    name: "Reguler SD",
    description:
      "Pendampingan pelajaran sekolah harian dan penguatan konsep dasar. Khusus siswa Kelas 6 SD, materi sudah termasuk persiapan TKA.",
    facilities: [
      "Sudah termasuk persiapan TKA (khusus Kelas 6)",
      "Gratis Tanya PR Malam (19.00–22.00 WIB)",
      "Ringkasan materi praktis & bank soal SD",
      "Laporan perkembangan belajar per sesi",
    ],
    pricing: buildPricing(80000, 70000, 90),
  },
  {
    id: "reguler-smp",
    badge: "Kelas 7 – 9 SMP",
    name: "Reguler SMP",
    description:
      "Pendalaman konsep Matematika, IPA, IPS, dan Bahasa tanpa sekadar menghafal rumus. Khusus Kelas 9 SMP, sudah termasuk persiapan TKA.",
    facilities: [
      "Sudah termasuk persiapan TKA (khusus Kelas 9)",
      "Gratis Tanya PR Malam (19.00–22.00 WIB)",
      "Modul latihan soal & pembahasan per bab",
      "Laporan evaluasi berkala untuk orang tua",
    ],
    pricing: buildPricing(100000, 90000, 90),
  },
  {
    id: "reguler-sma",
    badge: "Kelas 10 – 12 SMA/SMK",
    name: "Reguler SMA",
    description:
      "Pendampingan mata pelajaran Saintek maupun Soshum secara terarah. Khusus Kelas 12, sudah termasuk pendampingan persiapan TKA & UTBK/SNBT.",
    facilities: [
      "Sudah termasuk persiapan TKA & UTBK/SNBT (Kelas 12)",
      "Gratis Tanya PR Malam (19.00–22.00 WIB)",
      "Ringkasan konsep inti & bank soal SMA",
      "Laporan perkembangan belajar terukur",
    ],
    pricing: buildPricing(120000, 110000, 90),
  },
];