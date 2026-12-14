// Lokasi file: app/components/PromoBanner.tsx
"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { siteConfig } from "../data/siteConfig";

interface PromoBannerProps {
  onOpenSpecialClass?: () => void;
}

export default function PromoBanner({ onOpenSpecialClass }: PromoBannerProps) {
  const promos = siteConfig.promos;
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (promos.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % promos.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [promos.length]);

  // Jika tidak ada promo aktif, bagian ini otomatis disembunyikan
  if (!promos || promos.length === 0) {
    return null;
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? promos.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % promos.length);
  };

  return (
    <section className="w-full bg-slate-50 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        {/* Rasio ramping 3:1 */}
        <div className="relative w-full aspect-[3/1] overflow-hidden rounded-2xl bg-navy/5">
          {promos.map((promo, index) => {
            const isExternalLink =
              promo.link && promo.link.startsWith("http");

            return (
              <div
                key={promo.id}
                className={`absolute inset-0 transition-opacity duration-500 ${
                  index === currentIndex ? "opacity-100 z-10" : "opacity-0 z-0"
                }`}
              >
                {isExternalLink ? (
                  <a
                    href={promo.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full h-full"
                  >
                    <img
                      src={promo.imageUrl}
                      alt={promo.alt}
                      className="w-full h-full object-cover"
                    />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={onOpenSpecialClass}
                    aria-label={promo.alt}
                    className="block w-full h-full cursor-pointer"
                  >
                    <img
                      src={promo.imageUrl}
                      alt={promo.alt}
                      className="w-full h-full object-cover"
                    />
                  </button>
                )}
              </div>
            );
          })}

          {promos.length > 1 && (
            <>
              <button
                onClick={prevSlide}
                aria-label="Promo sebelumnya"
                className="absolute left-3 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/80 hover:bg-white text-navy shadow-sm cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextSlide}
                aria-label="Promo berikutnya"
                className="absolute right-3 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/80 hover:bg-white text-navy shadow-sm cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}