// Lokasi file: app/components/SpecialClassModal.tsx
"use client";

import { useState, useMemo } from "react";
import {
  X,
  GraduationCap,
  CheckCircle2,
  Loader2,
  Send,
  MessageCircle,
  Info,
} from "lucide-react";
import { supabase, isSupabaseConfigured } from "../lib/supabaseClient";
import { siteConfig } from "../data/siteConfig";

interface SpecialClassModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type SpecialProgramType =
  | "Intensif TKA (Kelas Bersama)"
  | "Lentera Kampus / Persiapan UTBK-SNBT (Kelas Bersama)";

type ParticipantLevel = "SD" | "SMP" | "SMA/SMK" | "Gap Year / Alumni";

const SPECIAL_PROGRAMS: SpecialProgramType[] = [
  "Intensif TKA (Kelas Bersama)",
  "Lentera Kampus / Persiapan UTBK-SNBT (Kelas Bersama)",
];

const TKA_FOCUS_OPTIONS = [
  "Numerasi / Matematika",
  "Literasi Bahasa Indonesia",
  "Literasi Bahasa Inggris",
  "IPA / Sains",
  "IPS / Sosial",
];

const KAMPUS_FOCUS_OPTIONS = [
  "TPS (Penalaran Umum & Kuantitatif)",
  "PPU & Pemahaman Bacaan (PBM)",
  "Penalaran Matematika",
  "Literasi Bahasa Indonesia",
  "Literasi Bahasa Inggris",
];

export default function SpecialClassModal({
  isOpen,
  onClose,
}: SpecialClassModalProps) {
  const [programType, setProgramType] = useState<SpecialProgramType>(
    "Intensif TKA (Kelas Bersama)"
  );
  const [fullName, setFullName] = useState("");
  const [nickname, setNickname] = useState("");
  const [level, setLevel] = useState<ParticipantLevel>("SMP");
  const [grade, setGrade] = useState("Kelas 9");
  const [schoolName, setSchoolName] = useState("");
  const [studentWhatsapp, setStudentWhatsapp] = useState("");

  const [parentName, setParentName] = useState("");
  const [parentWhatsapp, setParentWhatsapp] = useState("");

  const [classMode, setClassMode] = useState<
    "Online (GMeet / Zoom)" | "Tatap Muka / Offline (Area Yogyakarta)"
  >("Online (GMeet / Zoom)");
  const [selectedFocus, setSelectedFocus] = useState<string[]>([]);
  const [notes, setNotes] = useState("");
  const [agreedTerms, setAgreedTerms] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const isTka = programType === "Intensif TKA (Kelas Bersama)";

  const availableLevels: ParticipantLevel[] = useMemo(
    () =>
      isTka ? ["SD", "SMP", "SMA/SMK"] : ["SMA/SMK", "Gap Year / Alumni"],
    [isTka]
  );

  const gradeOptions = useMemo(() => {
    if (level === "SD") return ["Kelas 4", "Kelas 5", "Kelas 6"];
    if (level === "SMP") return ["Kelas 7", "Kelas 8", "Kelas 9"];
    if (level === "SMA/SMK") {
      return isTka ? ["Kelas 10", "Kelas 11", "Kelas 12"] : ["Kelas 12"];
    }
    return [];
  }, [level, isTka]);

  const focusOptions = isTka ? TKA_FOCUS_OPTIONS : KAMPUS_FOCUS_OPTIONS;

  if (!isOpen) return null;

  const handleProgramChange = (newProgram: SpecialProgramType) => {
    setProgramType(newProgram);
    setSelectedFocus([]);
    if (newProgram === "Intensif TKA (Kelas Bersama)") {
      setLevel("SMP");
      setGrade("Kelas 9");
    } else {
      setLevel("SMA/SMK");
      setGrade("Kelas 12");
    }
  };

  const handleLevelChange = (newLevel: ParticipantLevel) => {
    setLevel(newLevel);
    if (newLevel === "SD") setGrade("Kelas 6");
    else if (newLevel === "SMP") setGrade("Kelas 9");
    else if (newLevel === "SMA/SMK") setGrade("Kelas 12");
    else setGrade("");
  };

  const toggleFocus = (item: string) => {
    setSelectedFocus((prev) =>
      prev.includes(item) ? prev.filter((f) => f !== item) : [...prev, item]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (selectedFocus.length === 0) {
      setErrorMessage("Mohon pilih minimal satu fokus materi atau subtes.");
      return;
    }

    if (!agreedTerms) {
      setErrorMessage(
        "Mohon centang persetujuan ketentuan pendaftaran kelas terlebih dahulu."
      );
      return;
    }

    setIsSubmitting(true);

    try {
      if (!isSupabaseConfigured || !supabase) {
        throw new Error(
          "Database Supabase belum terhubung. Silakan hubungi Admin melalui WhatsApp."
        );
      }

      const payload = {
        program_type: programType,
        full_name: fullName,
        nickname,
        level,
        grade: gradeOptions.length > 0 ? grade : "Gap Year / Alumni",
        school_name: schoolName,
        student_whatsapp: studentWhatsapp.trim() || null,
        parent_name: parentName,
        parent_whatsapp: parentWhatsapp,
        class_mode: classMode,
        focus_subjects: selectedFocus,
        notes: notes.trim() || null,
      };

      const { error } = await supabase
        .from("special_class_registrations")
        .insert([payload]);

      if (error) throw error;

      setIsSuccess(true);
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : "Terjadi kendala saat mengirim pendaftaran. Silakan coba lagi.";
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

  const waConfirmMessage = encodeURIComponent(
    `Halo Admin Lentera Bimbel, saya baru saja mengisi form pendaftaran ${programType} atas nama ${fullName} (${level}${
      gradeOptions.length > 0 ? ` - ${grade}` : ""
    }, metode ${classMode}). Mohon info jadwal batch dan rincian pembayarannya ya.`
  );
  const waConfirmUrl = `${siteConfig.contact.whatsappLink}?text=${waConfirmMessage}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-dark/60 backdrop-blur-xs">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header Pop-up */}
        <div className="px-6 py-5 bg-navy text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-gold">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-lg leading-tight">
                Pendaftaran Kelas Bersama &amp; Program Khusus
              </h3>
              <p className="text-xs text-slate-300">
                Pendaftaran batch reguler khusus TKA &amp; Persiapan Kampus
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
            <div className="text-center py-8 space-y-5">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <div className="space-y-2">
                <h4 className="font-heading text-2xl font-bold text-navy">
                  Pendaftaran Kelas Berhasil Dikirim!
                </h4>
                <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  Terima kasih, pendaftaran{" "}
                  <strong className="text-navy">{programType}</strong> untuk{" "}
                  <strong className="text-navy">{fullName}</strong> telah kami
                  terima. Admin akan segera menghubungi via WhatsApp untuk
                  konfirmasi jadwal batch dan rincian biaya.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <a
                  href={waConfirmUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm shadow-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Konfirmasi via WhatsApp Admin</span>
                </a>
                <button
                  onClick={handleClose}
                  className="w-full sm:w-auto px-5 py-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-navy font-semibold text-sm transition-colors cursor-pointer"
                >
                  Tutup
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {errorMessage && (
                <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs leading-relaxed">
                  {errorMessage}
                </div>
              )}

              {/* Info Tanpa Free Trial */}
              <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#FFFBEB] border border-gold/40 text-navy text-xs leading-relaxed">
                <Info className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <p>
                  <strong>Informasi Program:</strong> Pendaftaran pada formulir
                  ini ditujukan untuk{" "}
                  <strong>Kelas Bersama (Kelompok / Batch Khusus)</strong>{" "}
                  dan <strong>tidak menggunakan sesi Free Trial</strong>.
                </p>
              </div>

              {/* 1. PILIH PROGRAM KELAS */}
              <div className="space-y-3">
                <p className="text-xs font-bold text-navy uppercase tracking-wider border-b border-slate-100 pb-2">
                  1. Pilihan Program Kelas Khusus
                </p>
                <div className="grid grid-cols-1 gap-2.5">
                  {SPECIAL_PROGRAMS.map((prog) => (
                    <button
                      type="button"
                      key={prog}
                      onClick={() => handleProgramChange(prog)}
                      className={`px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold border text-left transition-all cursor-pointer ${
                        programType === prog
                          ? "bg-navy text-white border-navy shadow-xs"
                          : "bg-white text-slate-700 border-slate-200 hover:border-navy/40"
                      }`}
                    >
                      {prog}
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. DATA PESERTA */}
              <div className="space-y-4 pt-2">
                <p className="text-xs font-bold text-navy uppercase tracking-wider border-b border-slate-100 pb-2">
                  2. Data Peserta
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
                      placeholder="Nama lengkap peserta"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-navy"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-navy mb-1.5">
                      Nama Panggilan *
                    </label>
                    <input
                      type="text"
                      required
                      value={nickname}
                      onChange={(e) => setNickname(e.target.value)}
                      placeholder="Nama panggilan sehari-hari"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-navy"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-navy mb-1.5">
                      Jenjang / Status *
                    </label>
                    <select
                      value={level}
                      onChange={(e) =>
                        handleLevelChange(e.target.value as ParticipantLevel)
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-navy"
                    >
                      {availableLevels.map((lvl) => (
                        <option key={lvl} value={lvl}>
                          {lvl}
                        </option>
                      ))}
                    </select>
                  </div>

                  {gradeOptions.length > 0 && (
                    <div>
                      <label className="block text-xs font-bold text-navy mb-1.5">
                        Kelas *
                      </label>
                      <select
                        value={grade}
                        onChange={(e) => setGrade(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-navy"
                      >
                        {gradeOptions.map((g) => (
                          <option key={g} value={g}>
                            {g}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-navy mb-1.5">
                      Asal Sekolah *
                    </label>
                    <input
                      type="text"
                      required
                      value={schoolName}
                      onChange={(e) => setSchoolName(e.target.value)}
                      placeholder={
                        level === "Gap Year / Alumni"
                          ? "Asal SMA/SMK sebelumnya"
                          : "Nama sekolah saat ini"
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-navy"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-navy mb-1.5">
                      No. WhatsApp Peserta (Opsional)
                    </label>
                    <input
                      type="tel"
                      value={studentWhatsapp}
                      onChange={(e) => setStudentWhatsapp(e.target.value)}
                      placeholder="081234567890"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-navy"
                    />
                  </div>
                </div>
              </div>

              {/* 3. DATA ORANG TUA / WALI */}
              <div className="space-y-4 pt-2">
                <p className="text-xs font-bold text-navy uppercase tracking-wider border-b border-slate-100 pb-2">
                  3. Data Orang Tua / Wali
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-navy mb-1.5">
                      Nama Orang Tua / Wali *
                    </label>
                    <input
                      type="text"
                      required
                      value={parentName}
                      onChange={(e) => setParentName(e.target.value)}
                      placeholder="Contoh: Ibu Rina / Bapak Andi"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-navy"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-navy mb-1.5">
                      No. WhatsApp Orang Tua *
                    </label>
                    <input
                      type="tel"
                      required
                      value={parentWhatsapp}
                      onChange={(e) => setParentWhatsapp(e.target.value)}
                      placeholder="081234567890"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-navy"
                    />
                  </div>
                </div>
              </div>

              {/* 4. METODE & FOKUS MATERI */}
              <div className="space-y-4 pt-2">
                <p className="text-xs font-bold text-navy uppercase tracking-wider border-b border-slate-100 pb-2">
                  4. Metode Kelas &amp; Fokus Materi
                </p>

                <div>
                  <label className="block text-xs font-bold text-navy mb-1.5">
                    Pilihan Metode Kelas *
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {(
                      [
                        "Online (GMeet / Zoom)",
                        "Tatap Muka / Offline (Area Yogyakarta)",
                      ] as const
                    ).map((mode) => (
                      <button
                        type="button"
                        key={mode}
                        onClick={() => setClassMode(mode)}
                        className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold border text-left transition-all cursor-pointer ${
                          classMode === mode
                            ? "bg-navy text-white border-navy shadow-xs"
                            : "bg-white text-slate-700 border-slate-200 hover:border-navy/40"
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-navy mb-2">
                    Fokus Materi / Subtes yang Diikuti * (Bisa pilih lebih dari
                    satu)
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {focusOptions.map((item) => {
                      const checked = selectedFocus.includes(item);
                      return (
                        <label
                          key={item}
                          className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-medium cursor-pointer transition-colors ${
                            checked
                              ? "bg-navy/5 border-navy text-navy font-semibold"
                              : "bg-white border-slate-200 text-slate-600"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleFocus(item)}
                            className="accent-navy shrink-0"
                          />
                          <span className="leading-tight">{item}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-navy mb-1.5">
                    Catatan Tambahan / Target Jurusan (Opsional)
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Contoh: Target Teknik Sipil UGM atau fokus peningkatan skor numerasi..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-navy resize-none"
                  />
                </div>
              </div>

              {/* 5. PERSETUJUAN */}
              <label className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#F8FAFF] border border-navy/20 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreedTerms}
                  onChange={(e) => setAgreedTerms(e.target.checked)}
                  className="accent-navy mt-0.5 shrink-0"
                />
                <span className="text-xs font-semibold text-navy leading-relaxed">
                  Saya memahami bahwa pendaftaran ini untuk Kelas Bersama /
                  Program Khusus (tanpa Free Trial) dan bersedia dihubungi Admin
                  untuk konfirmasi jadwal batch &amp; biaya. *
                </span>
              </label>

              {/* Tombol Kirim */}
              <button
                type="submit"
                disabled={isSubmitting || !agreedTerms}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-gold hover:bg-gold-hover disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold text-sm shadow-sm transition-colors cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Mengirim Pendaftaran...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Daftar Kelas Sekarang</span>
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