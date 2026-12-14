// Lokasi file: app/data/siteConfig.ts
// Ganti nilai di dalam tanda kutip kapan saja sesuai data asli Lentera Bimbel

export const siteConfig = {
  brandName: "Lentera Bimbel",
  tagline: "Bimbel Ramah dan Berprestasi",
  logoPath: "/images/logo-lentera.png", // Taruh file logo di folder public/images/
  contact: {
    address:
      "Jl. Tegalsari Sidomulyo, Tegalsari, Kel. Trimulyo, Kec. Sleman, Kabupaten Sleman, Daerah Istimewa Yogyakarta",
    email: "lenterabimbel20@gmail.com",
    whatsappDisplay: "0851-8133-3714",
    whatsappLink: "https://wa.me/6285181333714",
  },
  socialMedia: {
    instagram: {
      handle: "@lenterabimbel.jogja",
      url: "https://www.instagram.com/lenterabimbel.jogja",
    },
    threads: {
      handle: "@lenterabimbel.jogja",
      url: "https://www.threads.net/@lenterabimbel.jogja",
    },
    tiktok: {
      handle: "@lenterabimbel.jogja",
      url: "https://www.tiktok.com/@lenterabimbel.jogja",
    },
  },
  // Aturan Blueprint: Jika array promos kosong [], Banner Promo otomatis disembunyikan
  promos: [] as { id: string; imageUrl: string; alt: string; link?: string }[],
};