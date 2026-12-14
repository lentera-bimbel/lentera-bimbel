// Lokasi file: app/data/landingData.ts
// Ganti isi testimoni dan FAQ di bawah ini kapan saja sesuai data asli Lentera Bimbel

export interface TestimonialItem {
  id: number;
  name: string;
  role: string;
  program: string;
  quote: string;
  rating: number;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const testimonialsData: TestimonialItem[] = [
  {
    id: 1,
    name: "Ibu Putri",
    role: "Orang Tua Siswa Program Calistung (Visit – Sleman)",
    program: "Program Calistung (Visit)",
    quote:
      "Awalnya anak saya gampang bosan kalau diajak latihan membaca di rumah. Alhamdulillah, kakaknya dari Lentera Bimbel sabar banget dan cara ngajarnya diselipin permainan sederhana. Sekarang anak saya justru sering nungguin jadwal lesnya karena merasa nyaman dan nggak tertekan.",
    rating: 5,
  },
  {
    id: 2,
    name: "Bapak Rico",
    role: "Orang Tua Siswa Kelas 5 SD (Visit – Yogyakarta)",
    program: "Reguler SD (Visit)",
    quote:
      "Yang paling membantu buat saya sebagai orang tua yang kerja adalah laporan perkembangannya yang jelas. Jadi saya tahu persis materi mana yang sudah dipahami anak dan mana yang masih perlu diulang. Layanan Tanya PR jam malamnya juga sangat menolong pas anak buntu ngerjain tugas matematika.",
    rating: 5,
  },
  {
    id: 3,
    name: "Ibu Ani",
    role: "Orang Tua Siswa Kelas 8 SMP (Online)",
    program: "Reguler SMP (Online)",
    quote:
      "Dulu anak saya kalau belajar IPA dan Matematika cuma hafalin rumus, jadi begitu soalnya dibalik sedikit langsung bingung. Di sini tutornya benar-benar ngajarin dari konsep dasarnya pelan-pelan. Kelihatan banget sekarang dia jauh lebih percaya diri waktu mau menghadapi ulangan harian.",
    rating: 5,
  },
  {
    id: 4,
    name: "Najwa",
    role: "Siswa Kelas 11 SMA (Online)",
    program: "Reguler SMA (Online)",
    quote:
      "Enaknya belajar di Lentera Bimbel itu suasananya santai tapi tetap terarah. Kalau aku belum paham satu bab, nggak langsung buru-buru pindah materi. Ringkasan materi sama latihan soal buat persiapan UTS/UAS-nya juga rapi banget, jadi belajar mandiri di luar jam les kerasa lebih ringan.",
    rating: 5,
  },
  {
    id: 5,
    name: "Ibu Dewi",
    role: "Orang Tua Siswa Program Intensif TKA SMP (Online)",
    program: "Intensif TKA SMP (Online)",
    quote:
      "Saya suka karena di awal ada pemetaan kemampuan dulu, jadi latihannya nggak asal kasih soal tapi fokus ke bagian yang memang masih lemah. Setiap selesai tryout juga dibahas strateginya bareng tentor, bukan cuma dikasih lihat skornya saja.",
    rating: 5,
  },
  {
    id: 6,
    name: "Aulia",
    role: "Lentera Kampus / Gap Year (Online)",
    program: "Lentera Kampus (Online)",
    quote:
      "Sebagai peserta gap year, tantangan terbesarnya itu jaga ritme belajar biar nggak gampang panik. Tutor di Lentera Kampus enak diajak diskusi soal strategi pengerjaan dan ngatur target belajar bertahap. Rasanya punya teman belajar yang suportif tanpa bikin stres.",
    rating: 5,
  },
];

export const faqData: FaqItem[] = [
  {
    question: "Bagaimana cara mendaftar dan mencoba Free Trial?",
    answer:
      "Cukup klik tombol 'Klaim Free Trial' di halaman ini, isi data singkat siswa dan pilihan program, lalu tim admin Lentera Bimbel akan menghubungi melalui WhatsApp untuk menjadwalkan sesi coba gratis 1 kali.",
  },
  {
    question: "Apa perbedaan metode belajar Visit dan Online?",
    answer:
      "Metode Visit (Tatap Muka) berarti tentor datang langsung ke rumah siswa dan saat ini tersedia untuk area seluruh DIY. Sedangkan metode Online (Daring) dapat diikuti siswa dari seluruh Indonesia secara interaktif melalui Google Meet atau Zoom.",
  },
  {
    question: "Bagaimana mekanisme jika siswa berhalangan hadir (Reschedule)?",
    answer:
      "Jadwal belajar di Lentera Bimbel fleksibel. Orang tua atau siswa cukup menginformasikan rencana perubahan jadwal kepada tentor atau admin sebelum sesi dimulai sesuai ketentuan yang disepakati agar sesi dapat dijadwalkan ulang.",
  },
  {
    question: "Apakah fasilitas Tanya PR Malam berlaku untuk semua program?",
    answer:
      "Ya, layanan konsultasi PR malam pukul 19.00–22.00 WIB tersedia bagi siswa aktif sesuai ketentuan layanan pada masing-masing program agar siswa tetap terbantu saat belajar mandiri di rumah.",
  },
  {
    question: "Apakah orang tua mendapatkan laporan perkembangan belajar anak?",
    answer:
      "Tentu. Salah satu misi kami adalah transparansi penuh kepada orang tua. Kami memberikan laporan perkembangan berkala mencakup kehadiran, pemahaman materi per bab, serta catatan evaluasi dari tentor.",
  },
];