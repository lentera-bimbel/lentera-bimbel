// Lokasi file: app/layout.tsx
import type { Metadata } from "next";
import { Bricolage_Grotesque, Onest } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const onest = Onest({
  subsets: ["latin"],
  variable: "--font-onest",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lentera Bimbel | Belajar Memahami, Bertumbuh dengan Percaya Diri",
  description:
    "Pendampingan belajar yang ramah, terukur, dan transparan untuk membantu siswa memahami pelajaran dan mempersiapkan langkah akademik berikutnya.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${bricolage.variable} ${onest.variable} scroll-smooth`}>
      <body className="font-sans bg-white text-slate-800 antialiased">
        {children}
      </body>
    </html>
  );
}