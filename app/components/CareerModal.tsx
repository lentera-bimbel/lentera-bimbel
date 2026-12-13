// Lokasi file: app/components/CareerModal.tsx
"use client";

import { useState } from "react";
import {
  X,
  Briefcase,
  CheckCircle2,
  Loader2,
  Send,
  Upload,
  Link as LinkIcon,
} from "lucide-react";
import { supabase, isSupabaseConfigured } from "../lib/supabaseClient";

interface CareerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const POSITIONS = [
  "Tentor",
  "Academic (Pembuat Modul)",
  "Admin",
  "Finance",
  "Marketing",
  "Creative",
] as const;

const LEVELS = [
  "Calistung",
  "SD",
  "SMP",
  "SMA",
  "TKA",
  "Lentera Kampus",
] as const;

export default function CareerModal({ isOpen, onClose }: CareerModalProps) {
  const [position, setPosition] = useState<string>("Tentor");
  const [fullName, setFullName] = useState("");
  const [domicile, setDomicile] = useState("");
  const [email, setEmail] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [education, setEducation] = useState("");

  // Berkas
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [portfolioType, setPortfolioType] = useState<"link" | "file">("link");
  const [portfolioLink, setPortfolioLink] = useState("");
  const [portfolioFile, setPortfolioFile] = useState<File | null>(null);

  // Kolom Tambahan Otomatis (Tentor & Academic)
  const [teachingMethod, setTeachingMethod] = useState("Keduanya");
  const [selectedLevels, setSelectedLevels] = useState<string[]>([]);
  const [subjects, setSubjects] = useState("");
  const [willingToCreateModule, setWillingToCreateModule] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  if (!isOpen) return null;

  const isTentor = position === "Tentor";
  const isAcademic = position === "Academic (Pembuat Modul)";
  const showAcademicFields = isTentor || isAcademic;

  const toggleLevel = (level: string) => {
    setSelectedLevels((prev) =>
      prev.includes(level)
        ? prev.filter((item) => item !== level)
        : [...prev, level]
    );
  };

  const uploadFileToSupabase = async (file: File, folder: string) => {
    if (!supabase) throw new Error("Supabase belum terhubung.");
    const fileExt = file.name.split(".").pop();
    const cleanName = `${Date.now()}-${Math.random()
      .toString(36)
      .substring(2, 8)}.${fileExt}`;
    const filePath = `${folder}/${cleanName}`;

    const { error: uploadError } = await supabase.storage
      .from("career-files")
      .upload(filePath, file);

    if (uploadError) throw uploadError;

    const { data } = supabase.storage
      .from("career-files")
      .getPublicUrl(filePath);

    return data.publicUrl;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!cvFile) {
      setErrorMessage("Mohon unggah file CV Anda dalam format PDF.");
      return;
    }

    if (showAcademicFields && selectedLevels.length === 0) {
      setErrorMessage("Mohon pilih minimal satu jenjang yang dikuasai.");
      return;
    }

    setIsSubmitting(true);

    try {
      if (!isSupabaseConfigured || !supabase) {
        throw new Error(
          "Database Supabase belum dihubungkan. Kita akan menghubungkannya di langkah berikutnya!"
        );
      }

      // 1. Upload CV (PDF) ke Supabase Storage
      const cvUrl = await uploadFileToSupabase(cvFile, "cv");

      // 2. Upload Portofolio jika berupa file, atau pakai link jika diisi
      let finalPortfolioUrl: string | null = null;
      if (portfolioType === "file" && portfolioFile) {
        finalPortfolioUrl = await uploadFileToSupabase(
          portfolioFile,
          "portfolio"
        );
      } else if (portfolioType === "link" && portfolioLink.trim() !== "") {
        finalPortfolioUrl = portfolioLink.trim();
      }

      // 3. Simpan data lamaran ke tabel career_applications
      const payload = {
        position,
        full_name: fullName,
        domicile,
        email,
        birth_date: birthDate,
        whatsapp,
        education,
        cv_url: cvUrl,
        portfolio_url: finalPortfolioUrl,
        teaching_method: isTentor ? teachingMethod : null,
        mastered_levels: showAcademicFields ? selectedLevels : null,
        mastered_subjects: showAcademicFields ? subjects : null,
        willing_to_create_module: isTentor ? willingToCreateModule : false,
      };

      const { error } = await supabase
        .from("career_applications")
        .insert([payload]);

      if (error) throw error;

      setIsSuccess(true);
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : "Terjadi kendala saat mengirim lamaran. Silakan coba lagi.";
      setErrorMessage(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setIsSuccess(false);
    setErrorMessage("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-dark/60 backdrop-blur-xs">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header Pop-up */}
        <div className="px-6 py-5 bg-navy text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-gold">
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-lg leading-tight">
                Form Karir Lentera Bimbel
              </h3>
              <p className="text-xs text-slate-300">
                Bergabung dan bertumbuh bersama tim kami
              </p>
            </div>
          </div>
          <button
            onClick={handleClose}
            aria-label="Tutup form"
            className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Isi Pop-up */}
        <div className="p-6 overflow-y-auto">
          {isSuccess ? (
            <div className="text-center py-10 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h4 className="font-heading text-2xl font-bold text-navy">
                Lamaran Berhasil Dikirim!
              </h4>
              <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                Terima kasih telah melamar posisi{" "}
                <strong className="text-navy">{position}</strong> di Lentera
                Bimbel. Tim kami akan meninjau berkas Anda dan menghubungi
                melalui WhatsApp atau Email jika sesuai dengan kebutuhan.
              </p>
              <button
                onClick={handleClose}
                className="mt-2 px-6 py-2.5 rounded-xl bg-navy hover:bg-navy-dark text-white font-semibold text-sm transition-colors cursor-pointer"
              >
                Tutup
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {errorMessage && (
                <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs leading-relaxed">
                  {errorMessage}
                </div>
              )}

              {/* 1. Pilihan Posisi yang Dilamar */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-navy uppercase tracking-wider">
                  1. Pilihan Posisi yang Dilamar *
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {POSITIONS.map((pos) => (
                    <button
                      type="button"
                      key={pos}
                      onClick={() => setPosition(pos)}
                      className={`px-3 py-2.5 rounded-xl text-xs font-semibold border text-center transition-all cursor-pointer ${
                        position === pos
                          ? "bg-navy text-white border-navy shadow-xs"
                          : "bg-white text-slate-700 border-slate-200 hover:border-navy/40"
                      }`}
                    >
                      {pos}
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Data Diri & Berkas */}
              <div className="space-y-4 pt-4 border-t border-slate-100">
                <p className="text-xs font-bold text-navy uppercase tracking-wider">
                  2. Data Diri &amp; Berkas (Wajib)
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-navy mb-1.5">
                      Nama Lengkap *
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Nama lengkap sesuai identitas"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-navy"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-navy mb-1.5">
                      Tanggal Lahir *
                    </label>
                    <input
                      type="date"
                      required
                      value={birthDate}
                      onChange={(e) => setBirthDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-navy"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-navy mb-1.5">
                      Email Aktif *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nama@email.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-navy"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-navy mb-1.5">
                      No. WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      placeholder="081234567890"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-navy"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-navy mb-1.5">
                      Alamat (Domisili) *
                    </label>
                    <input
                      type="text"
                      required
                      value={domicile}
                      onChange={(e) => setDomicile(e.target.value)}
                      placeholder="Contoh: Sleman, Yogyakarta"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-navy"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-navy mb-1.5">
                      Background Pendidikan *
                    </label>
                    <input
                      type="text"
                      required
                      value={education}
                      onChange={(e) => setEducation(e.target.value)}
                      placeholder="Contoh: S1 Pendidikan Matematika - UNY"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-navy"
                    />
                  </div>
                </div>

                {/* Upload CV (PDF) */}
                <div>
                  <label className="block text-xs font-bold text-navy mb-1.5">
                    Upload CV (Format PDF) *
                  </label>
                  <label className="flex items-center gap-3 px-4 py-3 rounded-xl border border-dashed border-navy/30 bg-[#F8FAFF] hover:bg-[#EEF4FF] transition-colors cursor-pointer">
                    <Upload className="w-5 h-5 text-navy shrink-0" />
                    <span className="text-xs sm:text-sm text-slate-600 truncate">
                      {cvFile
                        ? cvFile.name
                        : "Pilih file CV (.pdf) dari perangkat Anda"}
                    </span>
                    <input
                      type="file"
                      accept=".pdf,application/pdf"
                      required
                      onChange={(e) => setCvFile(e.target.files?.[0] || null)}
                      className="hidden"
                    />
                  </label>
                </div>

                {/* Portofolio (Opsional: Link atau Upload File) */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="block text-xs font-bold text-navy">
                      Portofolio (Opsional)
                    </label>
                    <div className="inline-flex rounded-lg bg-slate-100 p-0.5 text-[11px] font-semibold">
                      <button
                        type="button"
                        onClick={() => setPortfolioType("link")}
                        className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                          portfolioType === "link"
                            ? "bg-white text-navy shadow-xs"
                            : "text-slate-500"
                        }`}
                      >
                        Link
                      </button>
                      <button
                        type="button"
                        onClick={() => setPortfolioType("file")}
                        className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                          portfolioType === "file"
                            ? "bg-white text-navy shadow-xs"
                            : "text-slate-500"
                        }`}
                      >
                        Upload File
                      </button>
                    </div>
                  </div>

                  {portfolioType === "link" ? (
                    <div className="relative">
                      <LinkIcon className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="url"
                        value={portfolioLink}
                        onChange={(e) => setPortfolioLink(e.target.value)}
                        placeholder="https://drive.google.com/... atau link portofolio"
                        className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-navy"
                      />
                    </div>
                  ) : (
                    <label className="flex items-center gap-3 px-4 py-3 rounded-xl border border-dashed border-slate-300 bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer">
                      <Upload className="w-5 h-5 text-slate-500 shrink-0" />
                      <span className="text-xs sm:text-sm text-slate-600 truncate">
                        {portfolioFile
                          ? portfolioFile.name
                          : "Pilih file portofolio (PDF / Gambar)"}
                      </span>
                      <input
                        type="file"
                        accept=".pdf,.png,.jpg,.jpeg"
                        onChange={(e) =>
                          setPortfolioFile(e.target.files?.[0] || null)
                        }
                        className="hidden"
                      />
                    </label>
                  )}
                </div>
              </div>

              {/* 3. Kolom Tambahan Otomatis (Hanya Muncul untuk Tentor & Academic) */}
              {showAcademicFields && (
                <div className="space-y-4 pt-4 border-t border-slate-100 bg-[#FFFDF7] -mx-6 px-6 py-5 border-y border-gold/20">
                  <p className="text-xs font-bold text-navy uppercase tracking-wider">
                    3. Detail Khusus Posisi {position}
                  </p>

                  {/* Khusus Tentor: Metode Mengajar */}
                  {isTentor && (
                    <div>
                      <label className="block text-xs font-bold text-navy mb-1.5">
                        Metode Mengajar yang Dipilih *
                      </label>
                      <select
                        value={teachingMethod}
                        onChange={(e) => setTeachingMethod(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-navy"
                      >
                        <option value="Online">Online</option>
                        <option value="Visit (Jogja)">Visit (Jogja)</option>
                        <option value="Keduanya">Keduanya (Online &amp; Visit)</option>
                      </select>
                    </div>
                  )}

                  {/* Tentor & Academic: Jenjang yang Dikuasai */}
                  <div>
                    <label className="block text-xs font-bold text-navy mb-2">
                      Jenjang yang Dikuasai * (Bisa pilih lebih dari satu)
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {LEVELS.map((level) => {
                        const checked = selectedLevels.includes(level);
                        return (
                          <label
                            key={level}
                            className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-semibold cursor-pointer transition-colors ${
                              checked
                                ? "bg-navy/5 border-navy text-navy"
                                : "bg-white border-slate-200 text-slate-600"
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleLevel(level)}
                              className="accent-navy"
                            />
                            <span>{level}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  {/* Tentor & Academic: Mata Pelajaran yang Dikuasai */}
                  <div>
                    <label className="block text-xs font-bold text-navy mb-1.5">
                      Mata Pelajaran yang Dikuasai *
                    </label>
                    <input
                      type="text"
                      required
                      value={subjects}
                      onChange={(e) => setSubjects(e.target.value)}
                      placeholder="Contoh: Matematika, IPA, Bahasa Inggris"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-navy"
                    />
                  </div>

                  {/* Khusus Tentor: Checkbox Opsional Modul */}
                  {isTentor && (
                    <label className="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-gold/30 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={willingToCreateModule}
                        onChange={(e) =>
                          setWillingToCreateModule(e.target.checked)
                        }
                        className="accent-navy mt-0.5"
                      />
                      <span className="text-xs text-slate-700 leading-relaxed">
                        Saya bersedia ikut membantu menyusun modul pembelajaran
                        dengan tambahan fee.
                      </span>
                    </label>
                  )}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-gold hover:bg-gold-hover disabled:opacity-60 text-white font-semibold text-sm shadow-sm transition-colors cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Mengunggah Berkas &amp; Mengirim...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Kirim Lamaran {position}</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}