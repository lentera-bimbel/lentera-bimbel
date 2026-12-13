// Lokasi file: app/components/FreeTrialModal.tsx
"use client";

import { useState, useMemo } from "react";
import {
  X,
  Sparkles,
  CheckCircle2,
  Loader2,
  Send,
  Clock,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { supabase, isSupabaseConfigured } from "../lib/supabaseClient";
import { siteConfig } from "../data/siteConfig";

interface FreeTrialModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type JenjangType =
  | "PAUD/TK (Calistung)"
  | "SD"
  | "SMP"
  | "SMA/SMK"
  | "Gap Year / Alumni";

const JENJANG_OPTIONS: JenjangType[] = [
  "PAUD/TK (Calistung)",
  "SD",
  "SMP",
  "SMA/SMK",
  "Gap Year / Alumni",
];

const DAYS_OPTIONS = [
  "Senin",
  "Selasa",
  "Rabu",
  "Kamis",
  "Jumat",
  "Sabtu",
  "Minggu",
];

const PACKAGE_OPTIONS = [
  "4 Sesi (maks. 30 hari)",
  "8 Sesi (maks. 45 hari)",
  "12 Sesi (maks. 45 hari)",
];

const SUBJECTS_BY_JENJANG: Record<JenjangType, string[]> = {
  "PAUD/TK (Calistung)": ["Membaca", "Menulis", "Berhitung (Calistung)"],
  SD: [
    "All Mata Pelajaran SD",
    "Matematika",
    "Bahasa Indonesia",
    "Bahasa Inggris",
    "IPA / IPAS",
  ],
  SMP: ["Matematika", "IPA", "IPS", "Bahasa Indonesia", "Bahasa Inggris"],
  "SMA/SMK": [
    "Matematika",
    "Fisika",
    "Kimia",
    "Biologi",
    "Ekonomi",
    "Geografi",
    "Sosiologi",
    "Sejarah",
    "Bahasa Indonesia",
    "Bahasa Inggris",
    "Saintek",
    "Soshum (Persiapan UTBK/SNBT)",
  ],
  "Gap Year / Alumni": [
    "Matematika",
    "Fisika",
    "Kimia",
    "Biologi",
    "Ekonomi",
    "Geografi",
    "Sosiologi",
    "Sejarah",
    "Bahasa Indonesia",
    "Bahasa Inggris",
    "Saintek",
    "Soshum (Persiapan UTBK/SNBT)",
  ],
};

function getGradesByJenjang(jenjang: JenjangType): number[] {
  if (jenjang === "SD") return [1, 2, 3, 4, 5, 6];
  if (jenjang === "SMP") return [7, 8, 9];
  if (jenjang === "SMA/SMK") return [10, 11, 12];
  return [];
}

function getAvailablePrograms(jenjang: JenjangType, grade: number | null): string[] {
  if (jenjang === "PAUD/TK (Calistung)") return ["Calistung"];
  if (jenjang === "Gap Year / Alumni") return ["Lentera Kampus (Persiapan Kuliah)"];

  const programs: string[] = ["Reguler"];
  if (grade && [5, 6, 8, 9, 11, 12].includes(grade)) {
    programs.push("Intensif TKA");
  }
  if (grade && [11, 12].includes(grade)) {
    programs.push("Lentera Kampus (Persiapan Kuliah)");
  }
  return programs;
}

export default function FreeTrialModal({
  isOpen,
  onClose,
}: FreeTrialModalProps) {
  // 1. Data Siswa
  const [studentName, setStudentName] = useState("");
  const [nickname, setNickname] = useState("");
  const [jenjang, setJenjang] = useState<JenjangType>("SD");
  const [grade, setGrade] = useState<number | null>(1);
  const [schoolName, setSchoolName] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [studentWhatsapp, setStudentWhatsapp] = useState("");

  // 2. Data Orang Tua / Wali
  const [parentName, setParentName] = useState("");
  const [parentWhatsapp, setParentWhatsapp] = useState("");
  const [parentExpectation, setParentExpectation] = useState("");

  // 3. Program & Metode Belajar
  const [classType, setClassType] = useState<
    "Online (GMeet / Zoom)" | "Visit (Area Yogyakarta & sekitarnya)"
  >("Visit (Area Yogyakarta & sekitarnya)");
  const [visitAddress, setVisitAddress] = useState("");
  const [selectedProgram, setSelectedProgram] = useState("Reguler");
  const [sessionPackage, setSessionPackage] = useState(PACKAGE_OPTIONS[0]);
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);

  // 4. Penjadwalan Free Trial
  const [trialDay, setTrialDay] = useState("Senin");

  // 5. Syarat & Ketentuan
  const [agreedTerms, setAgreedTerms] = useState(false);

  // Status Form
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const gradeOptions = useMemo(() => getGradesByJenjang(jenjang), [jenjang]);
  const availablePrograms = useMemo(
    () => getAvailablePrograms(jenjang, grade),
    [jenjang, grade]
  );
  const subjectOptions = useMemo(
    () => SUBJECTS_BY_JENJANG[jenjang],
    [jenjang]
  );

  if (!isOpen) return null;

  const handleJenjangChange = (newJenjang: JenjangType) => {
    setJenjang(newJenjang);
    const grades = getGradesByJenjang(newJenjang);
    const nextGrade = grades.length > 0 ? grades[0] : null;
    setGrade(nextGrade);

    const nextPrograms = getAvailablePrograms(newJenjang, nextGrade);
    setSelectedProgram(nextPrograms[0]);
    setSelectedSubjects([]);
  };

  const handleGradeChange = (newGrade: number) => {
    setGrade(newGrade);
    const nextPrograms = getAvailablePrograms(jenjang, newGrade);
    if (!nextPrograms.includes(selectedProgram)) {
      setSelectedProgram(nextPrograms[0]);
    }
  };

  const toggleSubject = (subject: string) => {
    setSelectedSubjects((prev) =>
      prev.includes(subject)
        ? prev.filter((item) => item !== subject)
        : [...prev, subject]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (selectedSubjects.length === 0) {
      setErrorMessage("Mohon pilih minimal satu mata pelajaran yang diminati.");
      return;
    }

    if (!agreedTerms) {
      setErrorMessage(
        "Mohon centang persetujuan Syarat & Ketentuan sebelum mengirim."
      );
      return;
    }

    setIsSubmitting(true);

    try {
      if (!isSupabaseConfigured || !supabase) {
        throw new Error(
          "Database Supabase belum dihubungkan. Kita akan menghubungkannya di langkah berikutnya!"
        );
      }

      const payload = {
        student_name: studentName,
        nickname,
        jenjang,
        grade: grade ? `Kelas ${grade}` : null,
        school_name: schoolName,
        birth_date: birthDate,
        student_whatsapp: studentWhatsapp.trim() || null,
        parent_name: parentName,
        parent_whatsapp: parentWhatsapp,
        parent_expectation: parentExpectation,
        class_type: classType,
        visit_address:
          classType === "Visit (Area Yogyakarta & sekitarnya)"
            ? visitAddress
            : null,
        selected_program: selectedProgram,
        session_package: sessionPackage,
        selected_subjects: selectedSubjects,
        trial_day: trialDay,
        agreed_terms: agreedTerms,
      };

      const { error } = await supabase
        .from("free_trial_requests")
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
    `Halo Admin Lentera Bimbel, saya ${parentName} (Orang Tua/Wali dari ${studentName}) baru saja mendaftar Free Trial program ${selectedProgram} (${classType}) untuk hari ${trialDay}. Mohon bantuannya untuk konfirmasi jadwal ya.`
  );
  const waConfirmUrl = `${siteConfig.contact.whatsappLink}?text=${waConfirmMessage}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-dark/60 backdrop-blur-xs">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header Pop-up */}
        <div className="px-6 py-5 bg-navy text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-gold">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-lg leading-tight">
                Pendaftaran Free Trial Lentera Bimbel
              </h3>
              <p className="text-xs text-slate-300">
                Coba belajar gratis 1x bersama tentor sebelum memilih paket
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
                  Pendaftaran Free Trial Diterima!
                </h4>
                <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  Terima kasih, data pendaftaran untuk{" "}
                  <strong className="text-navy">{studentName}</strong> telah
                  tersimpan. Admin Lentera Bimbel akan segera menghubungi Anda
                  melalui WhatsApp untuk konfirmasi jadwal.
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
                  <span>Chat WhatsApp Admin Sekarang</span>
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

              {/* 1. DATA SISWA */}
              <div className="space-y-4">
                <p className="text-xs font-bold text-navy uppercase tracking-wider border-b border-slate-100 pb-2">
                  1. Data Siswa
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-navy mb-1.5">
                      Nama Lengkap *
                    </label>
                    <input
                      type="text"
                      required
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      placeholder="Nama lengkap siswa"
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
                      Jenjang *
                    </label>
                    <select
                      value={jenjang}
                      onChange={(e) =>
                        handleJenjangChange(e.target.value as JenjangType)
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-navy"
                    >
                      {JENJANG_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Kelas Dinamis: Hanya muncul untuk SD, SMP, SMA/SMK */}
                  {gradeOptions.length > 0 && (
                    <div>
                      <label className="block text-xs font-bold text-navy mb-1.5">
                        Kelas *
                      </label>
                      <select
                        value={grade ?? gradeOptions[0]}
                        onChange={(e) =>
                          handleGradeChange(Number(e.target.value))
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-navy"
                      >
                        {gradeOptions.map((g) => (
                          <option key={g} value={g}>
                            Kelas {g}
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
                        jenjang === "Gap Year / Alumni"
                          ? "Asal SMA/SMK sebelumnya"
                          : "Nama sekolah saat ini"
                      }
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

                <div>
                  <label className="block text-xs font-bold text-navy mb-1.5">
                    No. WhatsApp Siswa (Opsional)
                  </label>
                  <input
                    type="tel"
                    value={studentWhatsapp}
                    onChange={(e) => setStudentWhatsapp(e.target.value)}
                    placeholder="Boleh dikosongkan jika belum ada"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-navy"
                  />
                </div>
              </div>

              {/* 2. DATA ORANG TUA / WALI */}
              <div className="space-y-4 pt-2">
                <p className="text-xs font-bold text-navy uppercase tracking-wider border-b border-slate-100 pb-2">
                  2. Data Orang Tua / Wali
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

                <div>
                  <label className="block text-xs font-bold text-navy mb-1.5">
                    Harapan Orang Tua tentang Pendidikan Anak *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={parentExpectation}
                    onChange={(e) => setParentExpectation(e.target.value)}
                    placeholder="Ceritakan target belajar atau pendekatan yang cocok untuk anak..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-navy resize-none"
                  />
                </div>
              </div>

              {/* 3. PILIHAN PROGRAM & METODE BELAJAR */}
              <div className="space-y-4 pt-2">
                <p className="text-xs font-bold text-navy uppercase tracking-wider border-b border-slate-100 pb-2">
                  3. Pilihan Program &amp; Metode Belajar
                </p>

                <div>
                  <label className="block text-xs font-bold text-navy mb-1.5">
                    Jenis Kelas *
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {(
                      [
                        "Visit (Area Yogyakarta & sekitarnya)",
                        "Online (GMeet / Zoom)",
                      ] as const
                    ).map((type) => (
                      <button
                        type="button"
                        key={type}
                        onClick={() => setClassType(type)}
                        className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold border text-left transition-all cursor-pointer ${
                          classType === type
                            ? "bg-navy text-white border-navy shadow-xs"
                            : "bg-white text-slate-700 border-slate-200 hover:border-navy/40"
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Logika Otomatis: Alamat wajib muncul jika pilih Visit */}
                {classType === "Visit (Area Yogyakarta & sekitarnya)" && (
                  <div className="p-4 rounded-xl bg-[#F8FAFF] border border-navy/15">
                    <label className="block text-xs font-bold text-navy mb-1.5">
                      Alamat Lengkap &amp; Kecamatan (Area Jogja) *
                    </label>
                    <textarea
                      rows={2}
                      required
                      value={visitAddress}
                      onChange={(e) => setVisitAddress(e.target.value)}
                      placeholder="Contoh: Jl. Kaliurang KM 7, Kec. Depok, Sleman, Yogyakarta"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:border-navy resize-none"
                    />
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-navy mb-1.5">
                      Pilihan Program *
                    </label>
                    <select
                      value={selectedProgram}
                      onChange={(e) => setSelectedProgram(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-navy"
                    >
                      {availablePrograms.map((prog) => (
                        <option key={prog} value={prog}>
                          {prog}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-navy mb-1.5">
                      Rencana Paket Sesi *
                    </label>
                    <select
                      value={sessionPackage}
                      onChange={(e) => setSessionPackage(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-navy"
                    >
                      {PACKAGE_OPTIONS.map((pkg) => (
                        <option key={pkg} value={pkg}>
                          {pkg}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Mata Pelajaran Dinamis */}
                <div>
                  <label className="block text-xs font-bold text-navy mb-2">
                    Mata Pelajaran yang Dipilih * (Bisa pilih lebih dari satu)
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {subjectOptions.map((subject) => {
                      const checked = selectedSubjects.includes(subject);
                      return (
                        <label
                          key={subject}
                          className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-medium cursor-pointer transition-colors ${
                            checked
                              ? "bg-navy/5 border-navy text-navy font-semibold"
                              : "bg-white border-slate-200 text-slate-600"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleSubject(subject)}
                            className="accent-navy shrink-0"
                          />
                          <span className="leading-tight">{subject}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* 4. PENJADWALAN FREE TRIAL */}
              <div className="space-y-3 pt-2">
                <p className="text-xs font-bold text-navy uppercase tracking-wider border-b border-slate-100 pb-2">
                  4. Penjadwalan Free Trial
                </p>

                <div>
                  <label className="block text-xs font-bold text-navy mb-1.5">
                    Pilihan Hari Free Trial *
                  </label>
                  <select
                    value={trialDay}
                    onChange={(e) => setTrialDay(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-navy"
                  >
                    {DAYS_OPTIONS.map((day) => (
                      <option key={day} value={day}>
                        {day}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Kotak Info Penting */}
                <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#FFFBEB] border border-gold/40 text-navy text-xs leading-relaxed">
                  <Clock className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <p>
                    <strong>Info Penting:</strong> Sesi Free Trial hanya
                    tersedia pada jam sore pukul{" "}
                    <strong>17.00 – 20.00 WIB</strong>, menyesuaikan
                    ketersediaan tentor.
                  </p>
                </div>
              </div>

              {/* 5. SYARAT & KETENTUAN (WAJIB CENTANG) */}
              <div className="space-y-3 pt-2">
                <p className="text-xs font-bold text-navy uppercase tracking-wider border-b border-slate-100 pb-2 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-gold" />
                  <span>5. Syarat &amp; Ketentuan</span>
                </p>

                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs text-slate-600 leading-relaxed">
                  <ol className="list-decimal list-outside ml-4 space-y-1.5">
                    <li>
                      <strong className="text-navy">Transparansi Hasil:</strong>{" "}
                      Lentera Bimbel tidak menjamin 100% nilai pasti naik,
                      karena hasil belajar tetap bergantung pada proses,
                      konsistensi, dan usaha siswa.
                    </li>
                    <li>
                      <strong className="text-navy">Masa Berlaku Sesi:</strong>{" "}
                      Paket 4 sesi berlaku maksimal 30 hari; paket 8 dan 12 sesi
                      berlaku maksimal 45 hari.
                    </li>
                    <li>
                      <strong className="text-navy">
                        Aturan Reschedule Siswa:
                      </strong>{" "}
                      Perubahan jadwal maksimal dilakukan 3 jam sebelum kelas
                      dimulai; jika kurang dari 3 jam, sesi dianggap hangus.
                    </li>
                    <li>
                      <strong className="text-navy">
                        Komitmen Lentera Bimbel:
                      </strong>{" "}
                      Jika pembatalan atau reschedule kurang dari 3 jam berasal
                      dari pihak bimbel/tentor, kelas akan dijadwalkan ulang
                      ditambah bonus gratis 1 sesi.
                    </li>
                  </ol>
                </div>

                <label className="flex items-start gap-2.5 p-3 rounded-xl bg-[#F8FAFF] border border-navy/20 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreedTerms}
                    onChange={(e) => setAgreedTerms(e.target.checked)}
                    className="accent-navy mt-0.5 shrink-0"
                  />
                  <span className="text-xs font-semibold text-navy leading-relaxed">
                    Saya telah membaca, memahami, dan menyetujui 4 poin Syarat
                    &amp; Ketentuan Lentera Bimbel di atas. *
                  </span>
                </label>
              </div>

              {/* Tombol Kirim (Hanya aktif jika Syarat & Ketentuan dicentang) */}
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
                    <span>Kirim Pendaftaran</span>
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