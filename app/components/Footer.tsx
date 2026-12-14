// Lokasi file: app/components/Footer.tsx
import { MapPin, Mail, Phone, Clock } from "lucide-react";
import { siteConfig } from "../data/siteConfig";

export default function Footer() {
  return (
    <footer className="bg-navy-dark text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Kolom 1: Logo & Deskripsi Singkat */}
          <div className="space-y-4">
            <a href="#" className="inline-flex items-center gap-3 group">
              <div className="w-11 h-11 rounded-xl bg-white p-1.5 flex items-center justify-center shadow-sm shrink-0">
                <img
                  src={siteConfig.logoPath}
                  alt={`Logo ${siteConfig.brandName}`}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="font-heading font-bold text-lg text-white block leading-tight">
                  {siteConfig.brandName}
                </span>
                <span className="text-xs text-gold font-medium">
                  {siteConfig.tagline}
                </span>
              </div>
            </a>

            <p className="text-xs sm:text-sm text-slate-300/90 leading-relaxed">
              Pendampingan belajar privat dengan sistem{" "}
              <strong className="text-white">Home Visit (seluruh area DIY)</strong>{" "}
              maupun{" "}
              <strong className="text-white">Kelas Online Interaktif</strong>{" "}
              untuk siswa se-Indonesia.
            </p>

            {/* Media Sosial */}
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={siteConfig.socialMedia.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Lentera Bimbel"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-gold text-white flex items-center justify-center transition-colors"
              >
                <svg
                  className="w-4 h-4 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>

              <a
                href={siteConfig.socialMedia.threads.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Threads Lentera Bimbel"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-gold text-white flex items-center justify-center transition-colors text-xs font-bold"
              >
                @
              </a>

              <a
                href={siteConfig.socialMedia.tiktok.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok Lentera Bimbel"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-gold text-white flex items-center justify-center transition-colors"
              >
                <svg
                  className="w-4 h-4 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Kolom 2: Navigasi Cepat */}
          <div>
            <h3 className="font-heading font-bold text-white text-sm uppercase tracking-wider mb-4">
              Navigasi
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="#tentang"
                  className="hover:text-gold transition-colors"
                >
                  Tentang Kami
                </a>
              </li>
              <li>
                <a
                  href="#fasilitas"
                  className="hover:text-gold transition-colors"
                >
                  Fasilitas Belajar
                </a>
              </li>
              <li>
                <a
                  href="#program"
                  className="hover:text-gold transition-colors"
                >
                  Program &amp; Harga
                </a>
              </li>
              <li>
                <a
                  href="#testimoni"
                  className="hover:text-gold transition-colors"
                >
                  Testimoni
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-gold transition-colors">
                  Pertanyaan Umum (FAQ)
                </a>
              </li>
            </ul>
          </div>

          {/* Kolom 3: Program Layanan */}
          <div>
            <h3 className="font-heading font-bold text-white text-sm uppercase tracking-wider mb-4">
              Program Belajar
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>Privat Calistung (PAUD/TK)</li>
              <li>Privat Reguler SD (Kelas 1–6)</li>
              <li>Privat Reguler SMP (Kelas 7–9)</li>
              <li>Privat Reguler SMA/SMK (Kelas 10–12)</li>
              <li>Kelas Bersama Intensif TKA &amp; UTBK</li>
            </ul>
          </div>

          {/* Kolom 4: Kontak & Lokasi */}
          <div>
            <h3 className="font-heading font-bold text-white text-sm uppercase tracking-wider mb-4">
              Hubungi Kami
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-1" />
                <span className="leading-relaxed">
                  {siteConfig.contact.address}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <a
                  href={siteConfig.contact.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold transition-colors font-medium text-white"
                >
                  {siteConfig.contact.whatsappDisplay} (WhatsApp)
                </a>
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
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span>Layanan Tanya PR: 19.00 – 22.00 WIB</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Hak Cipta */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            &copy; 2026 {siteConfig.brandName}. Seluruh hak cipta dilindungi.
          </p>
          <p>Home Visit Seluruh DIY &amp; Kelas Online Se-Indonesia</p>
        </div>
      </div>
    </footer>
  );
}