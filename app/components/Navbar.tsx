// Lokasi file: app/components/Navbar.tsx
"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { siteConfig } from "../data/siteConfig";

interface NavbarProps {
  onOpenFreeTrial: () => void;
  onOpenLogin: () => void;
}

const NAV_LINKS = [
  { label: "Tentang Kami", href: "#tentang" },
  { label: "Fasilitas", href: "#fasilitas" },
  { label: "Program & Harga", href: "#program" },
  { label: "Testimoni", href: "#testimoni" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar({
  onOpenFreeTrial,
  onOpenLogin,
}: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Nama Brand */}
          <a href="#" className="flex items-center gap-3 shrink-0">
            <img
              src={siteConfig.logoPath}
              alt={`Logo ${siteConfig.brandName}`}
              className="w-10 h-10 object-contain"
            />
            <div>
              <span className="font-heading font-bold text-lg sm:text-xl text-navy block leading-tight">
                {siteConfig.brandName}
              </span>
              <span className="text-[11px] sm:text-xs text-slate-500 block">
                {siteConfig.tagline}
              </span>
            </div>
          </a>

          {/* Navigasi Desktop */}
          <nav className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-700 hover:text-navy transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Tombol Aksi Desktop */}
          <div className="hidden lg:flex items-center gap-5">
            <button
              type="button"
              onClick={onOpenLogin}
              className="text-sm font-bold text-navy hover:text-gold transition-colors cursor-pointer"
            >
              Masuk
            </button>
            <button
              type="button"
              onClick={onOpenFreeTrial}
              className="px-5 py-2.5 rounded-full bg-gold hover:bg-gold-hover text-white font-semibold text-sm shadow-xs transition-colors cursor-pointer"
            >
              Klaim Free Trial
            </button>
          </div>

          {/* Tombol Hamburger Mobile */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-label="Buka menu navigasi"
            className="lg:hidden p-2 rounded-xl text-navy hover:bg-slate-100 transition-colors cursor-pointer"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Dropdown Menu Mobile */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-100 px-4 pt-3 pb-6 space-y-3 shadow-lg">
          <nav className="flex flex-col space-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-3 py-2 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-navy transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenLogin();
              }}
              className="w-full py-2.5 rounded-xl border border-navy/20 text-navy font-bold text-sm hover:bg-navy/5 transition-colors cursor-pointer"
            >
              Masuk
            </button>
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenFreeTrial();
              }}
              className="w-full py-2.5 rounded-xl bg-gold hover:bg-gold-hover text-white font-semibold text-sm shadow-xs transition-colors cursor-pointer"
            >
              Klaim Free Trial
            </button>
          </div>
        </div>
      )}
    </header>
  );
}