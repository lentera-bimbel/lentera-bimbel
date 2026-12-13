// Lokasi file: app/data/programsData.ts
// Ganti placeholder [Harga ...] kapan saja sesuai daftar harga resmi Lentera Bimbel

export type LearningMethod = "visit" | "online";
export type TkaLevel = "SD" | "SMP" | "SMA";

export interface PackagePrice {
  name: "Reguler" | "Intensif" | "Fokus";
  sessions: string;
  validity: string;
  visitPrice: string;
  onlinePrice: string;
}

export interface ProgramItem {
  id: string;
  name: string;
  badge: string;
  description: string;
  facilities: string[];
  hasLevelSelector?: boolean; // Khusus Intensif TKA (SD, SMP, SMA)
  pricing?: PackagePrice[];
  pricingByLevel?: Record<TkaLevel, PackagePrice[]>;
}

const createPlaceholderPricing = (prefix: string): PackagePrice[] => [
  {
    name: "Reguler",
    sessions: "4 Sesi",
    validity: "Maks. 30 Hari",
    visitPrice: `[Harga Visit 4 Sesi - ${prefix}]`,
    onlinePrice: `[Harga Online 4 Sesi - ${prefix}]`,
  },
  {
    name: "Intensif",
    sessions: "8 Sesi",
    validity: "Maks. 45 Hari",
    visitPrice: `[Harga Visit 8 Sesi - ${prefix}]`,
    onlinePrice: `[Harga Online 8 Sesi - ${prefix}]`,
  },
  {
    name: "Fokus",
    sessions: "12 Sesi",
    validity: "Maks. 45 Hari",
    visitPrice: `[Harga Visit 12 Sesi - ${prefix}]`,
    onlinePrice: `[Harga Online 12 Sesi - ${prefix}]`,
  },
];

export const programsData: ProgramItem[] = [
  {
    id: "calistung",
    name: "Calistung",
    badge: "PAUD / TK",
    description:
      "Program Calistung ditujukan bagi anak yang sedang mengembangkan kemampuan membaca, menulis, dan berhitung. Pembelajaran dilakukan secara bertahap dengan pendekatan yang ramah, menggunakan contoh sederhana, permainan edukatif, dan latihan yang disesuaikan dengan kemampuan anak.",
    facilities: [
      "Pendampingan belajar sesuai kemampuan awal anak",
      "Media dan latihan belajar sesuai materi",
      "Evaluasi perkembangan kemampuan dasar",
      "Laporan perkembangan berkala untuk orang tua",
      "Konsultasi PR gratis sesuai ketentuan layanan",
      "Free trial satu kali di awal",
    ],
    pricing: createPlaceholderPricing("Calistung"),
  },
  {
    id: "sd",
    name: "SD",
    badge: "Kelas 1–6 SD",
    description:
      "Program SD membantu siswa memahami materi pembelajaran sekolah, memperkuat kemampuan dasar, serta membangun kebiasaan belajar yang baik. Tutor membantu siswa memahami materi yang belum dikuasai melalui penjelasan sederhana, contoh sehari-hari, dan latihan soal bertahap.",
    facilities: [
      "Pembelajaran sesuai jenjang dan kebutuhan siswa",
      "Pendampingan materi sekolah dan PR",
      "Latihan soal sesuai materi, UTS, dan UAS",
      "Evaluasi pemahaman",
      "Laporan perkembangan berkala untuk orang tua",
      "Konsultasi PR gratis sesuai ketentuan layanan",
      "Bank soal sesuai hak akses",
      "Free trial satu kali di awal",
    ],
    pricing: createPlaceholderPricing("SD"),
  },
  {
    id: "smp",
    name: "SMP",
    badge: "Kelas 7–9 SMP",
    description:
      "Program SMP membantu siswa memahami materi yang semakin kompleks, bukan hanya menghafal rumus atau mengerjakan soal berdasarkan contoh. Pembelajaran menekankan penguasaan konsep, kemampuan berpikir logis, dan latihan soal secara bertahap.",
    facilities: [
      "Pemetaan kebutuhan belajar",
      "Pembelajaran sesuai tingkat kemampuan siswa",
      "Latihan soal, persiapan UTS/UAS, dan pembahasan",
      "Evaluasi hasil belajar",
      "Laporan perkembangan berkala untuk orang tua",
      "Konsultasi PR gratis sesuai ketentuan layanan",
      "Bank soal sesuai hak akses",
      "Free trial satu kali di awal",
    ],
    pricing: createPlaceholderPricing("SMP"),
  },
  {
    id: "sma",
    name: "SMA",
    badge: "Kelas 10–12 SMA",
    description:
      "Program SMA memberikan pendampingan akademik sesuai kebutuhan siswa, baik untuk memperkuat pemahaman materi sekolah, mengatasi kesulitan pada mata pelajaran tertentu, maupun mempersiapkan evaluasi akademik. Pembelajaran dapat difokuskan pada materi yang belum dipahami, latihan soal, serta pengembangan kemampuan belajar mandiri.",
    facilities: [
      "Pemetaan kebutuhan belajar",
      "Pendampingan materi sesuai kebutuhan",
      "Latihan soal, persiapan UTS/UAS, dan pembahasan",
      "Evaluasi pemahaman",
      "Laporan perkembangan berkala untuk orang tua",
      "Konsultasi PR gratis sesuai ketentuan layanan",
      "Bank soal sesuai hak akses",
      "Free trial satu kali di awal",
    ],
    pricing: createPlaceholderPricing("SMA"),
  },
  {
    id: "intensif-tka",
    name: "Intensif TKA",
    badge: "Pilihan: SD, SMP, SMA",
    description:
      "Program TKA SD, SMP, SMA dirancang untuk membantu siswa mempersiapkan diri menghadapi Tes Kemampuan Akademik melalui penguatan konsep, latihan soal, pembahasan, dan evaluasi berkala. Siswa tidak hanya berlatih menjawab soal, tetapi juga diajak memahami konsep, mengenali pola pertanyaan, dan mengembangkan strategi pengerjaan.",
    facilities: [
      "Pemetaan kemampuan awal",
      "Materi dan latihan persiapan TKA",
      "Bank soal sesuai program",
      "Pembahasan soal",
      "Tryout",
      "Evaluasi hasil latihan dan tryout",
      "Laporan perkembangan berkala untuk orang tua",
      "Konsultasi PR gratis sesuai ketentuan layanan",
      "Free trial satu kali di awal",
    ],
    hasLevelSelector: true,
    pricingByLevel: {
      SD: createPlaceholderPricing("TKA SD"),
      SMP: createPlaceholderPricing("TKA SMP"),
      SMA: createPlaceholderPricing("TKA SMA"),
    },
  },
  {
    id: "lentera-kampus",
    name: "Lentera Kampus",
    badge: "Kelas Akhir & Gap Year",
    description:
      "Lentera Kampus merupakan program pendampingan bagi siswa yang sedang mempersiapkan seleksi masuk perguruan tinggi. Program ini terbuka bagi siswa kelas akhir SMA/SMK maupun peserta gap year. Pembelajaran berfokus pada pemetaan kemampuan, penguatan materi, latihan soal, pembahasan strategi, serta evaluasi untuk membantu peserta mempersiapkan diri menghadapi proses seleksi.",
    facilities: [
      "Pemetaan kemampuan awal",
      "Materi dan latihan persiapan seleksi perguruan tinggi",
      "Bank soal sesuai program",
      "Pembahasan soal",
      "Tryout",
      "Evaluasi hasil latihan dan tryout",
      "Laporan perkembangan berkala untuk orang tua",
      "Konsultasi PR gratis sesuai ketentuan layanan",
      "Free trial satu kali di awal",
    ],
    pricing: createPlaceholderPricing("Lentera Kampus"),
  },
];