// Lokasi file: app/components/Navbar.tsx
"use client";

import { useState } from "react";
import { Menu, X, BookOpen } from "lucide-react";
import { siteConfig } from "../data/siteConfig";

interface NavbarProps {
  onOpenFreeTrial: () => void;
}

const navLinks = [
  { label: "Tentang Kami", href: "#tentang" },
  { label: "Fasilitas", href: "#fasilitas" },
  { label: "Program & Harga", href: "#program" },
  { label: "Testimoni", href: "#testimoni" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar({ onOpenFreeTrial }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Kiri: Logo Lentera Bimbel */}
          <a href="#" className="flex items-center gap-3 group">
            {siteConfig.logoPath && !logoError ? (
              <div className="w-10 h-10 rounded-xl overflow-hidden flex items-center justify-center shrink-0">
                <img
                  src={siteConfig.logoPath}
                  alt={`Logo ${siteConfig.brandName}`}
                  onError={() => setLogoError(true)}
                  className="w-full h-full object-contain"
                />
              </div>
            ) : (
              <div className="w-10 h-10 rounded-xl bg-navy flex items-center justify-center text-gold shadow-sm group-hover:bg-navy-dark transition-colors shrink-0">
                <BookOpen className="w-5 h-5" />
              </div>
            )}
            <div className="flex flex-col">
              <span className="font-heading font-bold text-xl text-navy leading-tight">
                {siteConfig.brandName}
              </span>
              <span className="text-[11px] text-slate-500 font-medium">
                {siteConfig.tagline}
              </span>
            </div>
          </a>

          {/* Tengah (Desktop): Menu Smooth Scroll */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-600 hover:text-navy transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Kanan (Desktop): Tombol Masuk & CTA Klaim Free Trial */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="/login"
              className="px-4 py-2.5 text-sm font-semibold text-navy hover:bg-slate-50 rounded-xl transition-colors"
            >
              Masuk
            </a>
            <button
              onClick={onOpenFreeTrial}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-gold hover:bg-gold-hover rounded-xl shadow-sm transition-colors cursor-pointer"
            >
              Klaim Free Trial
            </button>
          </div>

          {/* Kanan (Mobile): Ikon Burger Bar */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-navy hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label="Buka menu navigasi"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Panel Menu Mobile */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 px-4 pt-3 pb-6 shadow-lg">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-4 py-3 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-navy transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col gap-2.5">
            <a
              href="/login"
              className="w-full text-center px-4 py-2.5 text-sm font-semibold text-navy border border-navy/20 rounded-xl hover:bg-slate-50 transition-colors"
            >
              Masuk
            </a>
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenFreeTrial();
              }}
              className="w-full px-4 py-2.5 text-sm font-semibold text-white bg-gold hover:bg-gold-hover rounded-xl shadow-sm transition-colors cursor-pointer"
            >
              Klaim Free Trial
            </button>
          </div>
        </div>
      )}
    </header>
  );
}