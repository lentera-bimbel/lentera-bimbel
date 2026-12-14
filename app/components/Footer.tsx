// Lokasi file: app/components/Footer.tsx
import {
  BookOpen,
  MapPin,
  Home,
  Mail,
  MessageCircle,
  Camera,
  AtSign,
  Share2,
  ExternalLink,
} from "lucide-react";
import { siteConfig } from "../data/siteConfig";

export default function Footer() {
  const currentYear = 2026;
  const officeMapsUrl = "https://maps.app.goo.gl/1PvtZ3YJqUHASXGD7";

  return (
    <footer className="bg-navy-dark text-slate-200 pt-16 pb-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Kolom 1: Brand & Deskripsi Singkat */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#" className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-gold">
                <BookOpen className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-xl text-white leading-tight">
                  {siteConfig.brandName}
                </span>
                <span className="text-[11px] text-slate-300">
                  {siteConfig.tagline}
                </span>
              </div>
            </a>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              Pendampingan belajar privat yang ramah, terukur, dan transparan
              dengan sistem Home Visit (guru datang ke rumah) untuk seluruh area
              DIY serta kelas Online se-Indonesia.
            </p>
          </div>

          {/* Kolom 2: Navigasi Cepat */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-heading font-bold text-white text-sm uppercase tracking-wider">
              Menu
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#tentang" className="hover:text-gold transition-colors">
                  Tentang Kami
                </a>
              </li>
              <li>
                <a href="#fasilitas" className="hover:text-gold transition-colors">
                  Fasilitas
                </a>
              </li>
              <li>
                <a href="#program" className="hover:text-gold transition-colors">
                  Program &amp; Harga
                </a>
              </li>
              <li>
                <a href="#testimoni" className="hover:text-gold transition-colors">
                  Testimoni
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-gold transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Kolom 3: Kontak & Area Layanan */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-heading font-bold text-white text-sm uppercase tracking-wider">
              Hubungi Kami
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-1" />
                <div className="space-y-1">
                  <span className="block text-xs font-semibold text-white">
                    Kantor Sekretariat:
                  </span>
                  <span className="block text-slate-300 leading-relaxed">
                    {siteConfig.contact.address}
                  </span>
                  <a
                    href={officeMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-gold hover:underline pt-0.5"
                  >
                    <span>Lihat di Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Home className="w-4 h-4 text-gold shrink-0 mt-1" />
                <div className="space-y-0.5">
                  <span className="block text-xs font-semibold text-white">
                    Layanan Offline (Home Visit):
                  </span>
                  <span className="block text-slate-300 leading-relaxed">
                    Tentor datang ke rumah siswa — Area seluruh DIY.
                  </span>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold shrink-0" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="hover:text-gold transition-colors break-all"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-gold shrink-0" />
                <a
                  href={siteConfig.contact.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold transition-colors"
                >
                  {siteConfig.contact.whatsappDisplay}
                </a>
              </li>
            </ul>
          </div>

          {/* Kolom 4: Media Sosial (Otomatis dari siteConfig.ts) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-heading font-bold text-white text-sm uppercase tracking-wider">
              Media Sosial
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={siteConfig.socialMedia.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-gold transition-colors"
                >
                  <Camera className="w-4 h-4 text-gold" />
                  <span>Instagram: {siteConfig.socialMedia.instagram.handle}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.socialMedia.threads.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-gold transition-colors"
                >
                  <AtSign className="w-4 h-4 text-gold" />
                  <span>Threads: {siteConfig.socialMedia.threads.handle}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.socialMedia.tiktok.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-gold transition-colors"
                >
                  <Share2 className="w-4 h-4 text-gold" />
                  <span>TikTok: {siteConfig.socialMedia.tiktok.handle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Hak Cipta */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {currentYear} {siteConfig.brandName}. Hak Cipta Dilindungi.
          </p>
          <p>Home Visit Seluruh DIY &amp; Online Seluruh Indonesia</p>
        </div>
      </div>
    </footer>
  );
}