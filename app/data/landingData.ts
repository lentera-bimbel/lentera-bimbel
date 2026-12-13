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
    name: "[Nama Orang Tua / Siswa 1]",
    role: "Orang Tua Siswa Kelas 5 SD",
    program: "Program SD (Visit Jogja)",
    quote:
      "Alhamdulillah anak saya sekarang jauh lebih tenang kalau mau ulangan. Tentornya sabar menjelaskan dari dasar, dan laporan perkembangannya bikin saya sebagai orang tua bisa ikut memantau dengan jelas.",
    rating: 5,
  },
  {
    id: 2,
    name: "[Nama Orang Tua / Siswa 2]",
    role: "Siswa Kelas 9 SMP",
    program: "Program SMP (Online)",
    quote:
      "Paling terbantu sama fitur Tanya PR Malam! Kalau malam lagi mentok ngerjain tugas Matematika, bisa langsung tanya dan dijelasin langkahnya sampai paham, bukan cuma dikasih jawaban.",
    rating: 5,
  },
  {
    id: 3,
    name: "[Nama Orang Tua / Siswa 3]",
    role: "Peserta Gap Year",
    program: "Lentera Kampus",
    quote:
      "Pembelajaran dan pembahasan tryout-nya terstruktur banget. Dari awal dipetakan dulu materi mana yang masih lemah, jadi waktu belajar terasa jauh lebih efektif dan percaya diri.",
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
      "Metode Visit (Tatap Muka) berarti tentor datang langsung ke rumah siswa dan saat ini tersedia untuk area Yogyakarta dan sekitarnya. Sedangkan metode Online (Daring) dapat diikuti siswa dari seluruh Indonesia secara interaktif melalui Google Meet atau Zoom.",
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