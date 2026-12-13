// Lokasi file: app/components/FaqSection.tsx
"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqData } from "../data/landingData";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="py-20 lg:py-28 bg-white scroll-mt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Bagian */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <span className="inline-block px-4 py-1 rounded-full bg-gold/15 text-navy text-xs font-bold uppercase tracking-wider">
            FAQ Singkat
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy leading-tight">
            Pertanyaan yang Sering Diajukan
          </h2>
          <p className="text-base text-slate-600">
            Jawaban cepat seputar pendaftaran, jadwal, dan sistem belajar di
            Lentera Bimbel.
          </p>
        </div>

        {/* Daftar Accordion FAQ */}
        <div className="space-y-3.5">
          {faqData.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`rounded-2xl border transition-all ${
                  isOpen
                    ? "border-navy/25 bg-[#F8FAFF] shadow-xs"
                    : "border-slate-200 bg-white hover:border-navy/20"
                }`}
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="font-heading font-bold text-navy text-base sm:text-lg">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-gold shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-navy/5 pt-4">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}