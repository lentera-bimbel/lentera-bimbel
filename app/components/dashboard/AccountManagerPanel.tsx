// Lokasi file: app/components/dashboard/AccountManagerPanel.tsx
"use client";

import { useState, useEffect, useCallback } from "react";
import {
  UserPlus,
  KeyRound,
  CheckCircle2,
  Copy,
  Check,
  Search,
  Loader2,
  ShieldAlert,
  RefreshCw,
  UserCheck,
  UserX,
  MessageCircle,
  X,
} from "lucide-react";

interface UserAccount {
  id: string;
  nama_lengkap: string;
  tanggal_lahir: string;
  role: string;
  status: string;
  wajib_ganti_sandi: boolean;
}

interface PinRevealData {
  title: string;
  nama_lengkap: string;
  tanggal_lahir: string;
  role: string;
  pin: string;
}

const ROLE_OPTIONS = [
  { value: "siswa", label: "Siswa" },
  { value: "tentor", label: "Tentor" },
  { value: "academic", label: "Academic" },
  { value: "admin", label: "Admin" },
  { value: "finance", label: "Finance" },
  { value: "marketing", label: "Marketing" },
  { value: "creative", label: "Creative" },
  { value: "owner", label: "Owner" },
];

export default function AccountManagerPanel({
  currentRole,
}: {
  currentRole: string;
}) {
  const [users, setUsers] = useState<UserAccount[]>([]);
  const [currentUserId, setCurrentUserId] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");

  // Form Buat Akun Baru
  const [namaLengkap, setNamaLengkap] = useState("");
  const [tanggalLahir, setTanggalLahir] = useState("");
  const [selectedRole, setSelectedRole] = useState("siswa");
  const [isCreating, setIsCreating] = useState(false);

  // Status Aksi & Modal PIN Sekali Tampil
  const [processingUserId, setProcessingUserId] = useState<string | null>(null);
  const [feedbackError, setFeedbackError] = useState("");
  const [pinModal, setPinModal] = useState<PinRevealData | null>(null);
  const [copied, setCopied] = useState(false);

  const fetchUsers = useCallback(async () => {
    setIsLoading(true);
    setFeedbackError("");
    try {
      const res = await fetch("/api/admin/users");
      const data = await res.json();
      if (!res.ok || !data.success) {
        setFeedbackError(data.message || "Gagal memuat data akun.");
        return;
      }
      setUsers(data.users || []);
      setCurrentUserId(data.currentUser?.userId || "");
    } catch {
      setFeedbackError("Gagal terhubung ke server saat memuat data akun.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleCreateAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedbackError("");
    setIsCreating(true);

    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "create",
          nama_lengkap: namaLengkap,
          tanggal_lahir: tanggalLahir,
          role: selectedRole,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setFeedbackError(data.message || "Gagal membuat akun baru.");
        return;
      }

      setUsers((prev) =>
        [...prev, data.user].sort((a, b) =>
          a.nama_lengkap.localeCompare(b.nama_lengkap)
        )
      );
      setNamaLengkap("");
      setTanggalLahir("");
      setCopied(false);

      // Tampilkan PIN sementara sekali saja
      setPinModal({
        title: "Akun Baru Berhasil Dibuat",
        nama_lengkap: data.user.nama_lengkap,
        tanggal_lahir: data.user.tanggal_lahir,
        role: data.user.role,
        pin: data.temporaryPin,
      });
    } catch {
      setFeedbackError("Terjadi kendala koneksi saat membuat akun.");
    } finally {
      setIsCreating(false);
    }
  };

  const handleUserAction = async (
    user: UserAccount,
    action: "approve" | "reset-pin" | "toggle-status"
  ) => {
    setFeedbackError("");
    setProcessingUserId(user.id);

    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action,
          user_id: user.id,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setFeedbackError(data.message || "Gagal memperbarui akun.");
        return;
      }

      setUsers((prev) =>
        prev.map((item) => (item.id === user.id ? data.user : item))
      );

      if (data.temporaryPin) {
        setCopied(false);
        setPinModal({
          title:
            action === "approve"
              ? "Akun Berhasil Di-ACC"
              : "PIN Sementara Baru Berhasil Dibuat",
          nama_lengkap: data.user.nama_lengkap,
          tanggal_lahir: data.user.tanggal_lahir,
          role: data.user.role,
          pin: data.temporaryPin,
        });
      }
    } catch {
      setFeedbackError("Terjadi kendala koneksi saat memperbarui akun.");
    } finally {
      setProcessingUserId(null);
    }
  };

  const filteredUsers = users.filter((u) => {
    const matchName = u.nama_lengkap
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchRole = roleFilter === "all" || u.role === roleFilter;
    return matchName && matchRole;
  });

  const availableRoleOptions =
    currentRole === "owner"
      ? ROLE_OPTIONS
      : ROLE_OPTIONS.filter((r) => r.value !== "owner");

  const buildShareText = (info: PinRevealData) => {
    return (
      `Halo ${info.nama_lengkap}, akun Portal Lentera Bimbel Anda (${info.role.toUpperCase()}) sudah aktif.\n\n` +
      `Silakan masuk melalui tombol *Masuk* di website Lentera Bimbel dengan data berikut:\n` +
      `• Nama Lengkap: ${info.nama_lengkap}\n` +
      `• Tanggal Lahir: ${info.tanggal_lahir}\n` +
      `• PIN Sementara: *${info.pin}*\n\n` +
      `Demi keamanan, Anda akan langsung diminta membuat kata sandi pribadi saat pertama kali masuk.`
    );
  };

  const handleCopyPinMessage = async () => {
    if (!pinModal) return;
    await navigator.clipboard.writeText(buildShareText(pinModal));
    setCopied(true);
  };

  return (
    <div className="space-y-8">
      {feedbackError && (
        <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm">
          {feedbackError}
        </div>
      )}

      {/* Bagian 1: Form Buat Akun & Generate PIN Otomatis */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs p-6 sm:p-7">
        <div className="flex items-center gap-2.5 mb-5">
          <div className="w-9 h-9 rounded-xl bg-[#EEF4FF] text-navy flex items-center justify-center">
            <UserPlus className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-heading text-lg font-bold text-navy">
              Buat &amp; Aktifkan Akun Baru
            </h2>
            <p className="text-xs text-slate-500">
              Sistem otomatis menghasilkan PIN default 6 digit acak dan mewajibkan
              ganti sandi saat login pertama.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleCreateAccount}
          className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end"
        >
          <div>
            <label className="block text-xs font-bold text-navy mb-1.5">
              Nama Lengkap *
            </label>
            <input
              type="text"
              required
              value={namaLengkap}
              onChange={(e) => setNamaLengkap(e.target.value)}
              placeholder="Sesuai data pendaftaran"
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
              value={tanggalLahir}
              onChange={(e) => setTanggalLahir(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-navy"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-navy mb-1.5">
              Peran (Role) *
            </label>
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-navy"
            >
              {availableRoleOptions.map((r) => (
                <option key={r.value} value={r.value}>
                  {r.label}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            disabled={isCreating}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gold hover:bg-gold-hover disabled:opacity-60 text-white font-semibold text-sm shadow-xs transition-colors cursor-pointer"
          >
            {isCreating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Membuat PIN...</span>
              </>
            ) : (
              <>
                <KeyRound className="w-4 h-4" />
                <span>Buat Akun &amp; PIN</span>
              </>
            )}
          </button>
        </form>
      </div>

      {/* Bagian 2: Daftar Akun Pengguna & Reset PIN */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-heading text-lg font-bold text-navy">
              Daftar Akun Portal ({filteredUsers.length})
            </h2>
            <p className="text-xs text-slate-500">
              Kelola status aktivasi akun, ACC pendaftar baru, dan reset PIN
              sementara.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari nama..."
                className="pl-9 pr-3.5 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-navy"
              />
            </div>

            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm bg-white focus:outline-none focus:border-navy"
            >
              <option value="all">Semua Role</option>
              {ROLE_OPTIONS.map((r) => (
                <option key={r.value} value={r.value}>
                  {r.label}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={fetchUsers}
              title="Muat ulang daftar akun"
              className="p-2 rounded-xl border border-slate-200 text-navy hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {isLoading ? (
          <div className="p-10 text-center text-sm text-slate-500 flex items-center justify-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin text-navy" />
            <span>Memuat daftar akun...</span>
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-500">
            Tidak ada akun yang cocok dengan filter pencarian.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  <th className="py-3.5 px-5">Nama Lengkap</th>
                  <th className="py-3.5 px-4">Tgl. Lahir</th>
                  <th className="py-3.5 px-4">Role</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4">Keamanan Sandi</th>
                  <th className="py-3.5 px-5 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                {filteredUsers.map((user) => {
                  const normalizedStatus = (user.status || "").toLowerCase();
                  const isActive =
                    normalizedStatus === "aktif" ||
                    normalizedStatus === "approved";
                  const isPending = normalizedStatus === "pending";
                  const isSelf = user.id === currentUserId;
                  const canManage =
                    currentRole === "owner" || user.role !== "owner";

                  return (
                    <tr key={user.id} className="hover:bg-slate-50/70">
                      <td className="py-3.5 px-5 font-semibold text-navy">
                        {user.nama_lengkap}
                        {isSelf && (
                          <span className="ml-2 px-2 py-0.5 rounded-full bg-navy/10 text-navy text-[10px] font-bold">
                            Anda
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-slate-600">
                        {user.tanggal_lahir}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="px-2.5 py-1 rounded-full bg-[#EEF4FF] text-navy text-xs font-bold uppercase">
                          {user.role}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        {isActive ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold">
                            Aktif
                          </span>
                        ) : isPending ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-semibold">
                            Pending
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold">
                            Nonaktif
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-xs">
                        {user.wajib_ganti_sandi ? (
                          <span className="text-amber-700 font-medium">
                            Wajib Ganti Sandi (PIN Default)
                          </span>
                        ) : (
                          <span className="text-emerald-700 font-medium">
                            Sandi Pribadi Aktif
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-5 text-right">
                        {canManage ? (
                          <div className="inline-flex items-center justify-end gap-2">
                            {isPending ? (
                              <button
                                type="button"
                                disabled={processingUserId === user.id}
                                onClick={() =>
                                  handleUserAction(user, "approve")
                                }
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors cursor-pointer"
                              >
                                <UserCheck className="w-3.5 h-3.5" />
                                <span>ACC &amp; Buat PIN</span>
                              </button>
                            ) : (
                              <button
                                type="button"
                                disabled={processingUserId === user.id}
                                onClick={() =>
                                  handleUserAction(user, "reset-pin")
                                }
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FFFBEB] hover:bg-gold/20 border border-gold/40 text-navy text-xs font-semibold transition-colors cursor-pointer"
                              >
                                <KeyRound className="w-3.5 h-3.5 text-gold" />
                                <span>Reset PIN</span>
                              </button>
                            )}

                            {!isSelf && user.role !== "owner" && (
                              <button
                                type="button"
                                disabled={processingUserId === user.id}
                                onClick={() =>
                                  handleUserAction(user, "toggle-status")
                                }
                                title={
                                  isActive
                                    ? "Nonaktifkan akun"
                                    : "Aktifkan kembali akun"
                                }
                                className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:text-navy hover:bg-slate-100 transition-colors cursor-pointer"
                              >
                                {isActive ? (
                                  <UserX className="w-4 h-4 text-red-500" />
                                ) : (
                                  <UserCheck className="w-4 h-4 text-emerald-600" />
                                )}
                              </button>
                            )}
                          </div>
                        ) : (
                          <span className="text-xs text-slate-400">
                            Dilindungi
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Pop-up PIN Sementara (Hanya Tampil Sekali) */}
      {pinModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-dark/60 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden">
            <div className="px-6 py-5 bg-navy text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-gold" />
                <h3 className="font-heading font-bold text-base sm:text-lg">
                  {pinModal.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPinModal(null)}
                className="p-1.5 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs leading-relaxed">
                <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <p>
                  <strong>Simpan atau kirim sekarang!</strong> Demi keamanan, PIN
                  sementara ini <strong>hanya ditampilkan sekali</strong> dan
                  tidak disimpan dalam bentuk teks biasa di server.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs sm:text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-500">Nama Lengkap:</span>
                  <span className="font-bold text-navy">
                    {pinModal.nama_lengkap}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Tanggal Lahir:</span>
                  <span className="font-semibold text-slate-700">
                    {pinModal.tanggal_lahir}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Role:</span>
                  <span className="font-bold text-navy uppercase">
                    {pinModal.role}
                  </span>
                </div>
                <div className="pt-3 mt-2 border-t border-slate-200 flex items-center justify-between">
                  <span className="text-slate-600 font-semibold">
                    PIN Sementara:
                  </span>
                  <span className="font-mono text-2xl font-extrabold tracking-widest text-navy bg-white px-3.5 py-1 rounded-xl border border-navy/20">
                    {pinModal.pin}
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyPinMessage}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-navy hover:bg-navy-dark text-white font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-gold" />
                      <span>Pesan Tersalin!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-gold" />
                      <span>Salin Pesan Login</span>
                    </>
                  )}
                </button>

                <a
                  href={`https://wa.me/?text=${encodeURIComponent(
                    buildShareText(pinModal)
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Kirim WhatsApp</span>
                </a>
              </div>

              <button
                type="button"
                onClick={() => setPinModal(null)}
                className="w-full py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-semibold transition-colors cursor-pointer"
              >
                Saya Sudah Menyimpan PIN Ini, Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}