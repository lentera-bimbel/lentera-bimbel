// Lokasi file: app/data/siteConfig.ts
// Ganti nilai di dalam tanda kutip [...] kapan saja sesuai data asli Lentera Bimbel

export const siteConfig = {
  brandName: "Lentera Bimbel",
  tagline: "Bimbel Ramah dan Berprestasi",
  logoPath: "/images/logo-lentera.png", // Taruh file logo di folder public/images/
  contact: {
    address: "[Alamat Lengkap]",
    email: "[Email Resmi]",
    whatsappDisplay: "[Nomor WhatsApp]",
    whatsappLink: "https://wa.me/6280000000000", // Ganti dengan [Link WhatsApp Admin]
  },
  socialMedia: {
    instagram: {
      handle: "[@username_ig]",
      url: "https://instagram.com/",
    },
    threads: {
      handle: "[@username_threads]",
      url: "https://threads.net/",
    },
    tiktok: {
      handle: "[@username_tiktok]",
      url: "https://tiktok.com/",
    },
  },
  // Aturan Blueprint: Jika array promos kosong [], Banner Promo otomatis disembunyikan
  promos: [] as { id: string; imageUrl: string; alt: string; link?: string }[],
};