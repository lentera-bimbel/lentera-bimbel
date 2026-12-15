// Lokasi file: app/components/LoginModal.tsx
"use client";

import { useState, useEffect } from "react";
import {
  X,
  Lock,
  Eye,
  EyeOff,
  Loader2,
  LogIn,
  ShieldCheck,
  CheckCircle2,
  Circle,
  KeyRound,
} from "lucide-react";
import { siteConfig } from "../data/siteConfig";

export type LoginModalMode = "login" | "force-change";

interface LoginModalProps {
  isOpen: boolean;
  initialMode?: LoginModalMode;
  onClose: () => void;
  onOpenWithMode?: (mode: LoginModalMode) => void;
}

export default function LoginModal({
  isOpen,
  initialMode = "login",
  onClose,
  onOpenWithMode,
}: LoginModalProps) {
  const [mode, setMode] = useState<LoginModalMode>(initialMode);
  const [loggedUserName, setLoggedUserName] = useState("");

  // State Form Login
  const [namaLengkap, setNamaLengkap] = useState("");
  const [tanggalLahir, setTanggalLahir] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // State Form Wajib Ganti Sandi
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Status Proses & Pesan Error
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    setMode(initialMode);
    setErrorMessage("");
  }, [initialMode, isOpen]);

  // Deteksi redirect dari middleware (?login=1 atau ?forceChangePassword=1)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);

    if (params.get("forceChangePassword") === "1") {
      setMode("force-change");
      onOpenWithMode?.("force-change");
      window.history.replaceState({}, "", "/");
    } else if (params.get("login") === "1") {
      setMode("login");
      onOpenWithMode?.("login");
      window.history.replaceState({}, "", "/");
    }
  }, [onOpenWithMode]);

  if (!isOpen) return null;

  // Aturan validasi sandi baru secara real-time
  const hasMinLength = newPassword.length >= 8;
  const hasUpperCase = /[A-Z]/.test(newPassword);
  const hasLowerCase = /[a-z]/.test(newPassword);
  const hasNumber = /[0-9]/.test(newPassword);
  const isConfirmMatch =
    confirmPassword.length > 0 && newPassword === confirmPassword;

  const isNewPasswordReady =
    hasMinLength &&
    hasUpperCase &&
    hasLowerCase &&
    hasNumber &&
    isConfirmMatch;

  const resetAllFields = () => {
    setNamaLengkap("");
    setTanggalLahir("");
    setPassword("");
    setShowPassword(false);
    setNewPassword("");
    setConfirmPassword("");
    setShowNewPassword(false);
    setShowConfirmPassword(false);
    setErrorMessage("");
    setLoggedUserName("");
    setMode("login");
  };

  const handleCloseModal = async () => {
    // Jika menutup saat masih wajib ganti sandi, hapus sesi sementara agar aman
    if (mode === "force-change") {
      try {
        await fetch("/api/auth/logout", { method: "POST" });
      } catch {
        // Abaikan error jaringan saat logout
      }
    }
    resetAllFields();
    onClose();
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nama_lengkap: namaLengkap,
          tanggal_lahir: tanggalLahir,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        setErrorMessage(
          data.message ||
            "Data login tidak sesuai. Periksa kembali nama lengkap, tanggal lahir, dan sandi Anda."
        );
        return;
      }

      // Jika wajib_ganti_sandi = true -> tahan akses & ubah modal ke Buat Kata Sandi Baru
      if (data.wajib_ganti_sandi) {
        setLoggedUserName(data.nama_lengkap || namaLengkap);
        setPassword("");
        setErrorMessage("");
        setMode("force-change");
        return;
      }

      // Langsung arahkan ke dashboard sesuai role
      window.location.href = data.redirectUrl || "/";
    } catch {
      setErrorMessage(
        "Gagal terhubung ke server. Periksa koneksi internet Anda dan coba lagi."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChangePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!isNewPasswordReady) {
      setErrorMessage(
        "Pastikan kata sandi baru memenuhi seluruh syarat keamanan dan konfirmasi sandi cocok."
      );
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/auth/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          new_password: newPassword,
          confirm_password: confirmPassword,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        setErrorMessage(
          data.message || "Gagal menyimpan kata sandi baru. Silakan coba lagi."
        );
        return;
      }

      // Sandi baru tersimpan -> arahkan langsung ke dashboard sesuai role
      window.location.href = data.redirectUrl || "/";
    } catch {
      setErrorMessage(
        "Gagal terhubung ke server. Silakan coba beberapa saat lagi."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      onClick={handleCloseModal}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-dark/60 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md max-h-[90vh] flex flex-col bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100"
      >
        {/* Header Modal */}
        <div className="px-6 pt-6 pb-4 flex items-start justify-between border-b border-slate-100 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#EEF4FF] text-navy flex items-center justify-center shrink-0">
              {mode === "login" ? (
                <Lock className="w-5 h-5" />
              ) : (
                <KeyRound className="w-5 h-5 text-gold" />
              )}
            </div>
            <div>
              <h2 className="font-heading text-xl font-bold text-navy leading-tight">
                {mode === "login"
                  ? `Masuk ke ${siteConfig.brandName}`
                  : "Buat Kata Sandi Baru"}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {mode === "login"
                  ? "Portal Siswa, Tentor, dan Tim Internal"
                  : loggedUserName
                  ? `Halo, ${loggedUserName}`
                  : "Aktivasi Keamanan Akun Pertama Kali"}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCloseModal}
            aria-label="Tutup modal"
            className="p-2 rounded-xl text-slate-400 hover:text-navy hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Konten Modal (Bisa di-scroll jika layar pendek) */}
        <div className="p-6 overflow-y-auto">
          {errorMessage && (
            <div className="mb-4 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs leading-relaxed">
              {errorMessage}
            </div>
          )}

          {mode === "login" ? (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              {/* 1. Nama Lengkap */}
              <div>
                <label className="block text-xs font-bold text-navy mb-1.5">
                  Nama Lengkap *
                </label>
                <input
                  type="text"
                  required
                  autoComplete="name"
                  value={namaLengkap}
                  onChange={(e) => setNamaLengkap(e.target.value)}
                  placeholder="Masukkan nama lengkap terdaftar"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:border-navy transition-colors"
                />
              </div>

              {/* 2. Tanggal Lahir */}
              <div>
                <label className="block text-xs font-bold text-navy mb-1.5">
                  Tanggal Lahir *
                </label>
                <input
                  type="date"
                  required
                  value={tanggalLahir}
                  onChange={(e) => setTanggalLahir(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:border-navy transition-colors"
                />
              </div>

              {/* 3. PIN / Kata Sandi dengan tombol mata */}
              <div>
                <label className="block text-xs font-bold text-navy mb-1.5">
                  PIN / Kata Sandi *
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Masukkan PIN 6 digit atau kata sandi"
                    className="w-full pl-3.5 pr-11 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:border-navy transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword ? "Sembunyikan sandi" : "Lihat sandi"
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-navy transition-colors cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gold hover:bg-gold-hover disabled:opacity-60 text-white font-semibold text-sm shadow-sm transition-colors cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Memverifikasi Akun...</span>
                  </>
                ) : (
                  <>
                    <LogIn className="w-4 h-4" />
                    <span>Masuk Sekarang</span>
                  </>
                )}
              </button>
            </form>
          ) : (
            <form onSubmit={handleChangePasswordSubmit} className="space-y-4">
              {/* Catatan Keamanan */}
              <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#FFFBEB] border border-gold/40 text-xs text-navy leading-relaxed">
                <ShieldCheck className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <p>
                  Demi keamanan, buat kata sandi pribadi Anda dan simpan agar
                  mudah diingat.
                </p>
              </div>

              {/* Kata Sandi Baru */}
              <div>
                <label className="block text-xs font-bold text-navy mb-1.5">
                  Kata Sandi Baru *
                </label>
                <div className="relative">
                  <input
                    type={showNewPassword ? "text" : "password"}
                    required
                    autoComplete="new-password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Minimal 8 karakter"
                    className="w-full pl-3.5 pr-11 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:border-navy transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword((prev) => !prev)}
                    aria-label={
                      showNewPassword
                        ? "Sembunyikan sandi baru"
                        : "Lihat sandi baru"
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-navy transition-colors cursor-pointer"
                  >
                    {showNewPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Konfirmasi Sandi Baru */}
              <div>
                <label className="block text-xs font-bold text-navy mb-1.5">
                  Konfirmasi Sandi Baru *
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    required
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Ketik ulang kata sandi baru"
                    className="w-full pl-3.5 pr-11 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:border-navy transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    aria-label={
                      showConfirmPassword
                        ? "Sembunyikan konfirmasi sandi"
                        : "Lihat konfirmasi sandi"
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-navy transition-colors cursor-pointer"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Indikator Syarat Kata Sandi */}
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5 text-xs">
                <p className="font-semibold text-navy mb-1">
                  Syarat Kata Sandi Baru:
                </p>
                <PasswordRuleItem
                  met={hasMinLength}
                  label="Minimal 8 karakter"
                />
                <PasswordRuleItem
                  met={hasUpperCase}
                  label="Minimal 1 huruf besar (A–Z)"
                />
                <PasswordRuleItem
                  met={hasLowerCase}
                  label="Minimal 1 huruf kecil (a–z)"
                />
                <PasswordRuleItem
                  met={hasNumber}
                  label="Minimal 1 angka (0–9)"
                />
                <PasswordRuleItem
                  met={isConfirmMatch}
                  label="Konfirmasi sandi baru sama persis"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting || !isNewPasswordReady}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-navy hover:bg-navy-dark disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold text-sm shadow-sm transition-colors cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Menyimpan Kata Sandi...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4 text-gold" />
                    <span>Simpan Sandi &amp; Lanjut ke Dashboard</span>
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

function PasswordRuleItem({ met, label }: { met: boolean; label: string }) {
  return (
    <div
      className={`flex items-center gap-2 ${
        met ? "text-emerald-700 font-medium" : "text-slate-500"
      }`}
    >
      {met ? (
        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
      ) : (
        <Circle className="w-3.5 h-3.5 text-slate-300 shrink-0" />
      )}
      <span>{label}</span>
    </div>
  );
}