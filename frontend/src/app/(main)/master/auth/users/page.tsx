"use client";
import React, { useState, useEffect } from "react";
import {
  Users,
  UserPlus,
  Shield,
  Search,
  Edit2,
  Trash2,
  Key,
  Mail,
  Phone,
  X,
  ChevronLeft,
  ChevronRight,
  Loader2,
  AlertCircle,
  Eye,
  EyeOff
} from "lucide-react";
import toast from "react-hot-toast";
import { useAppStore } from "@/lib/api";

interface UserRow {
  id: string;
  username: string;
  nama: string;
  hp: string;
  email: string;
  menu_klp: number | string;
  menu_klp_uraian?: string;
}

interface KlpOption {
  id: number | string;
  uraian: string;
}

export default function RegistrasiUserPage() {
  const token = useAppStore((state) => state.token);
  const urlRegister = useAppStore((state) => state.url.URL_DM_REGISTER);
  const urlKlpUsers = useAppStore((state) => state.url.URL_DM_KLP_USERS);

  // List & Pagination State
  const [users, setUsers] = useState<UserRow[]>([]);
  const [klpList, setKlpList] = useState<KlpOption[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [cariValue, setCariValue] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  // Modals
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isPassOpen, setIsPassOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<UserRow | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form State (Tambah & Edit)
  const [formNama, setFormNama] = useState("");
  const [formHp, setFormHp] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formUsername, setFormUsername] = useState("");
  const [formPassword, setFormPassword] = useState("");
  const [formConfirmPassword, setFormConfirmPassword] = useState("");
  const [formMenuKlp, setFormMenuKlp] = useState<string>("");
  const [showPass, setShowPass] = useState(false);

  const getAuthHeaders = () => {
    const currentToken = token || (typeof window !== "undefined" ? localStorage.getItem("token") : "");
    return {
      "Content-Type": "application/json",
      Authorization: `kikensbatara ${currentToken}`,
    };
  };

  // Ambil daftar Kelompok Pengguna untuk dropdown
  const fetchKlpOptions = async () => {
    try {
      const res = await fetch(`${urlKlpUsers}list`, {
        method: "GET",
        headers: getAuthHeaders(),
      });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) {
          setKlpList(data);
          if (data.length > 0 && !formMenuKlp) {
            setFormMenuKlp(String(data[0].id));
          }
        }
      }
    } catch (err) {
      console.warn("Gagal memuat opsi kelompok pengguna:", err);
    }
  };

  // Ambil data users dari API
  const fetchUsers = async (targetPage = page, query = cariValue) => {
    setIsLoading(true);
    try {
      const res = await fetch(`${urlRegister}view`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({
          data_ke: targetPage,
          cari_value: query,
          page_limit: 10,
        }),
      });

      if (!res.ok) throw new Error(`Status ${res.status}`);
      const resData = await res.json();

      if (resData && Array.isArray(resData.data)) {
        setUsers(resData.data);
        setTotalPages(resData.jml_data || 1);
        setTotalCount(resData.total ?? resData.data.length);
      } else {
        setUsers([]);
        setTotalPages(1);
        setTotalCount(0);
      }
    } catch (err: any) {
      console.error("Gagal memuat data users:", err);
      toast.error("Gagal mengambil data pengguna dari server.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchKlpOptions();
  }, []);

  useEffect(() => {
    fetchUsers(page, cariValue);
  }, [page]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    fetchUsers(1, cariValue);
  };

  const resetForm = () => {
    setFormNama("");
    setFormHp("");
    setFormEmail("");
    setFormUsername("");
    setFormPassword("");
    setFormConfirmPassword("");
    setFormMenuKlp(klpList.length > 0 ? String(klpList[0].id) : "");
    setShowPass(false);
  };

  // =========================================================================
  // CREATE: Tambah User Baru (/signup)
  // =========================================================================
  const openAddModal = () => {
    resetForm();
    setIsAddOpen(true);
  };

  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formNama.trim() || !formHp.trim() || !formEmail.trim() || !formUsername.trim() || !formPassword) {
      toast.error("Harap lengkapi semua kolom wajib!");
      return;
    }
    if (!/^[a-zA-Z0-9_]{3,14}$/.test(formUsername.trim())) {
      toast.error("Username harus 3–14 karakter (huruf, angka, atau underscore _).");
      return;
    }
    if (formPassword.length < 6) {
      toast.error("Password minimal 6 karakter!");
      return;
    }
    if (formPassword !== formConfirmPassword) {
      toast.error("Password dan Confirm Password tidak cocok!");
      return;
    }
    if (!formMenuKlp) {
      toast.error("Pilih Kelompok Pengguna (Level Akses)!");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch(`${urlRegister}signup`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({
          nama: formNama.trim(),
          hp: formHp.trim(),
          email: formEmail.trim(),
          username: formUsername.trim(),
          password: formPassword,
          menu_klp: Number(formMenuKlp),
        }),
      });

      const resData = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(resData.message || `Gagal mendaftarkan user (status ${res.status})`);
      }

      toast.success("Pengguna baru berhasil didaftarkan!");
      setIsAddOpen(false);
      fetchUsers(1, cariValue);
    } catch (err: any) {
      toast.error(err.message || "Gagal menambah data pengguna.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // =========================================================================
  // UPDATE: Edit Data User (/editData)
  // =========================================================================
  const openEditModal = (u: UserRow) => {
    setSelectedUser(u);
    setFormNama(u.nama || "");
    setFormHp(u.hp || "");
    setFormEmail(u.email || "");
    setFormUsername(u.username || "");
    setFormMenuKlp(String(u.menu_klp || ""));
    setIsEditOpen(true);
  };

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUser) return;
    if (!formNama.trim() || !formHp.trim() || !formEmail.trim() || !formUsername.trim() || !formMenuKlp) {
      toast.error("Harap lengkapi semua kolom!");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch(`${urlRegister}editData`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({
          id: selectedUser.id,
          nama: formNama.trim(),
          hp: formHp.trim(),
          email: formEmail.trim(),
          username: formUsername.trim(),
          menu_klp: Number(formMenuKlp),
        }),
      });

      if (!res.ok) throw new Error(`Status ${res.status}`);
      toast.success("Data pengguna berhasil diperbarui!");
      setIsEditOpen(false);
      fetchUsers(page, cariValue);
    } catch (err: any) {
      toast.error(err.message || "Gagal mengubah data pengguna.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // =========================================================================
  // UPDATE PASSWORD: Ganti Password (/editDataPass)
  // =========================================================================
  const openPassModal = (u: UserRow) => {
    setSelectedUser(u);
    setFormPassword("");
    setFormConfirmPassword("");
    setShowPass(false);
    setIsPassOpen(true);
  };

  const handlePassSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUser) return;
    if (formPassword.length < 6) {
      toast.error("Password baru minimal 6 karakter!");
      return;
    }
    if (formPassword !== formConfirmPassword) {
      toast.error("Password dan Confirm Password tidak cocok!");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch(`${urlRegister}editDataPass`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({
          id: selectedUser.id,
          password: formPassword,
        }),
      });

      if (!res.ok) throw new Error(`Status ${res.status}`);
      toast.success(`Password untuk ${selectedUser.nama} berhasil diperbarui!`);
      setIsPassOpen(false);
    } catch (err: any) {
      toast.error(err.message || "Gagal memperbarui password.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // =========================================================================
  // DELETE: Hapus User (/removeData)
  // =========================================================================
  const openDeleteModal = (u: UserRow) => {
    setSelectedUser(u);
    setIsDeleteOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!selectedUser) return;
    setIsSubmitting(true);
    try {
      const res = await fetch(`${urlRegister}removeData`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({ id: selectedUser.id }),
      });

      if (!res.ok) throw new Error(`Status ${res.status}`);
      toast.success(`Pengguna "${selectedUser.nama}" berhasil dihapus.`);
      setIsDeleteOpen(false);
      fetchUsers(page, cariValue);
    } catch (err: any) {
      toast.error(err.message || "Gagal menghapus pengguna.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderKlpBadge = (label?: string) => {
    const text = label || "Belum diatur";
    const lower = text.toLowerCase();
    if (lower.includes("admin")) {
      return <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-rose-100 text-rose-700">{text}</span>;
    }
    if (lower.includes("verif")) {
      return <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-100 text-amber-700">{text}</span>;
    }
    if (lower.includes("kadis") || lower.includes("kepala")) {
      return <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-purple-100 text-purple-700">{text}</span>;
    }
    return <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-blue-100 text-blue-700">{text}</span>;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-5 rounded-2xl border border-gray-100 shadow-xs">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700 bg-rose-50 px-2.5 py-1 rounded-full mb-1">
            <Shield size={13} className="text-rose-600" /> Data Master • Registrasi Pengguna
          </div>
          <h1 className="text-xl font-bold text-gray-900 tracking-tight">
            Manajemen Registrasi & Akun Pengguna
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Kelola data akun pengguna aplikasi beserta level akses kelompok pengguna (Role).
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold shadow-xs transition-colors cursor-pointer self-start sm:self-auto"
        >
          <UserPlus size={16} /> Tambah Pengguna
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-xs flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <form onSubmit={handleSearchSubmit} className="relative flex-1 max-w-md flex gap-2">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Cari nama lengkap pengguna..."
              value={cariValue}
              onChange={(e) => setCariValue(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-gray-900"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 bg-gray-900 hover:bg-gray-800 text-white rounded-xl text-xs font-semibold transition-colors cursor-pointer"
          >
            Cari
          </button>
        </form>

        <div className="text-xs text-gray-500 font-medium">
          Total: <span className="font-bold text-gray-900">{totalCount}</span> Pengguna
        </div>
      </div>

      {/* Tabel Pengguna */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/80 border-b border-gray-100 text-[11px] font-semibold text-gray-500 uppercase tracking-wider">
                <th className="py-3.5 px-4 w-12 text-center">No</th>
                <th className="py-3.5 px-4">Nama Lengkap</th>
                <th className="py-3.5 px-4">Username</th>
                <th className="py-3.5 px-4">Kontak (HP & Email)</th>
                <th className="py-3.5 px-4">Klp Pengguna</th>
                <th className="py-3.5 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-xs">
              {isLoading ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-gray-400">
                    <div className="flex flex-col items-center gap-2">
                      <Loader2 size={24} className="animate-spin text-blue-600" />
                      <span>Memuat data pengguna...</span>
                    </div>
                  </td>
                </tr>
              ) : users.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-gray-400">
                    <div className="flex flex-col items-center gap-2">
                      <Users size={28} className="text-gray-300" />
                      <span>Tidak ada data pengguna yang ditemukan.</span>
                    </div>
                  </td>
                </tr>
              ) : (
                users.map((u, idx) => (
                  <tr key={u.id} className="hover:bg-gray-50/70 transition-colors">
                    <td className="py-3.5 px-4 text-center text-gray-500 font-medium">
                      {(page - 1) * 10 + idx + 1}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-gray-900">{u.nama}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="font-mono text-gray-700 bg-gray-100 px-2 py-0.5 rounded">
                        @{u.username}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 space-y-0.5">
                      <div className="flex items-center gap-1.5 text-gray-700">
                        <Phone size={12} className="text-gray-400" />
                        <span>{u.hp || "-"}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-gray-500">
                        <Mail size={12} className="text-gray-400" />
                        <span>{u.email || "-"}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      {renderKlpBadge(u.menu_klp_uraian)}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          onClick={() => openEditModal(u)}
                          title="Edit Data"
                          className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                        >
                          <Edit2 size={15} />
                        </button>
                        <button
                          onClick={() => openPassModal(u)}
                          title="Ganti Password"
                          className="p-1.5 text-amber-600 hover:bg-amber-50 rounded-lg transition-colors cursor-pointer"
                        >
                          <Key size={15} />
                        </button>
                        <button
                          onClick={() => openDeleteModal(u)}
                          title="Hapus Pengguna"
                          className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="px-4 py-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-600">
            <span>
              Halaman <strong>{page}</strong> dari <strong>{totalPages}</strong>
            </span>
            <div className="flex items-center gap-1.5">
              <button
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="p-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronLeft size={15} />
              </button>
              <button
                disabled={page >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="p-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* =================================================================== */}
      {/* MODAL TAMBAH DATA PENGGUNA */}
      {/* =================================================================== */}
      {isAddOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-lg w-full overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <UserPlus size={18} className="text-blue-600" />
                <h2 className="text-sm font-bold text-gray-900">Tambah Pengguna Baru</h2>
              </div>
              <button onClick={() => setIsAddOpen(false)} className="text-gray-400 hover:text-gray-600 cursor-pointer">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Nama Lengkap *</label>
                <input
                  type="text"
                  required
                  value={formNama}
                  onChange={(e) => setFormNama(e.target.value)}
                  placeholder="Masukkan nama lengkap"
                  className="w-full px-3.5 py-2 text-xs border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-gray-900"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Nomor HP *</label>
                  <input
                    type="text"
                    required
                    value={formHp}
                    onChange={(e) => setFormHp(e.target.value)}
                    placeholder="08xxxxxxxxxx"
                    className="w-full px-3.5 py-2 text-xs border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-gray-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Email *</label>
                  <input
                    type="email"
                    required
                    value={formEmail}
                    onChange={(e) => setFormEmail(e.target.value)}
                    placeholder="nama@email.com"
                    className="w-full px-3.5 py-2 text-xs border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-gray-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Username *</label>
                  <input
                    type="text"
                    required
                    value={formUsername}
                    onChange={(e) => setFormUsername(e.target.value)}
                    placeholder="3-14 huruf/angka/_"
                    className="w-full px-3.5 py-2 text-xs border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-gray-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Klp Pengguna (Level Akses) *</label>
                  <select
                    required
                    value={formMenuKlp}
                    onChange={(e) => setFormMenuKlp(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-gray-900 bg-white"
                  >
                    <option value="">-- Pilih Kelompok --</option>
                    {klpList.map((k) => (
                      <option key={k.id} value={String(k.id)}>
                        {k.uraian}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Password *</label>
                  <div className="relative">
                    <input
                      type={showPass ? "text" : "password"}
                      required
                      value={formPassword}
                      onChange={(e) => setFormPassword(e.target.value)}
                      placeholder="Minimal 6 karakter"
                      className="w-full pl-3.5 pr-9 py-2 text-xs border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-gray-900"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass(!showPass)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
                    >
                      {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Confirm Password *</label>
                  <input
                    type={showPass ? "text" : "password"}
                    required
                    value={formConfirmPassword}
                    onChange={(e) => setFormConfirmPassword(e.target.value)}
                    placeholder="Ulangi password"
                    className="w-full px-3.5 py-2 text-xs border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-gray-900"
                  />
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end gap-2 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsAddOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-100 rounded-xl cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-xl disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting && <Loader2 size={14} className="animate-spin" />}
                  Simpan Pengguna
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODAL EDIT DATA PENGGUNA */}
      {/* =================================================================== */}
      {isEditOpen && selectedUser && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-lg w-full overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Edit2 size={17} className="text-blue-600" />
                <h2 className="text-sm font-bold text-gray-900">Edit Data Pengguna</h2>
              </div>
              <button onClick={() => setIsEditOpen(false)} className="text-gray-400 hover:text-gray-600 cursor-pointer">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleEditSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Nama Lengkap *</label>
                <input
                  type="text"
                  required
                  value={formNama}
                  onChange={(e) => setFormNama(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-gray-900"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Nomor HP *</label>
                  <input
                    type="text"
                    required
                    value={formHp}
                    onChange={(e) => setFormHp(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-gray-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Email *</label>
                  <input
                    type="email"
                    required
                    value={formEmail}
                    onChange={(e) => setFormEmail(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-gray-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Username *</label>
                  <input
                    type="text"
                    required
                    value={formUsername}
                    onChange={(e) => setFormUsername(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-gray-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Klp Pengguna (Level Akses) *</label>
                  <select
                    required
                    value={formMenuKlp}
                    onChange={(e) => setFormMenuKlp(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-gray-900 bg-white"
                  >
                    <option value="">-- Pilih Kelompok --</option>
                    {klpList.map((k) => (
                      <option key={k.id} value={String(k.id)}>
                        {k.uraian}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end gap-2 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsEditOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-100 rounded-xl cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-xl disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting && <Loader2 size={14} className="animate-spin" />}
                  Simpan Perubahan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODAL GANTI PASSWORD */}
      {/* =================================================================== */}
      {isPassOpen && selectedUser && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Key size={17} className="text-amber-600" />
                <h2 className="text-sm font-bold text-gray-900">Ganti Password: {selectedUser.nama}</h2>
              </div>
              <button onClick={() => setIsPassOpen(false)} className="text-gray-400 hover:text-gray-600 cursor-pointer">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handlePassSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Password Baru *</label>
                <input
                  type={showPass ? "text" : "password"}
                  required
                  value={formPassword}
                  onChange={(e) => setFormPassword(e.target.value)}
                  placeholder="Minimal 6 karakter"
                  className="w-full px-3.5 py-2 text-xs border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 text-gray-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Confirm Password Baru *</label>
                <input
                  type={showPass ? "text" : "password"}
                  required
                  value={formConfirmPassword}
                  onChange={(e) => setFormConfirmPassword(e.target.value)}
                  placeholder="Ulangi password baru"
                  className="w-full px-3.5 py-2 text-xs border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 text-gray-900"
                />
              </div>

              <label className="inline-flex items-center gap-2 text-xs text-gray-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showPass}
                  onChange={(e) => setShowPass(e.target.checked)}
                  className="rounded"
                />
                Tampilkan password
              </label>

              <div className="pt-3 flex items-center justify-end gap-2 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsPassOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-100 rounded-xl cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-amber-600 hover:bg-amber-700 text-white rounded-xl disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting && <Loader2 size={14} className="animate-spin" />}
                  Update Password
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODAL KONFIRMASI HAPUS */}
      {/* =================================================================== */}
      {isDeleteOpen && selectedUser && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-6 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
              <AlertCircle size={24} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900">Hapus Pengguna?</h3>
              <p className="text-xs text-gray-500 mt-1">
                Akun <strong>{selectedUser.nama}</strong> (@{selectedUser.username}) akan dihapus permanen.
              </p>
            </div>
            <div className="flex items-center justify-center gap-2 pt-2">
              <button
                onClick={() => setIsDeleteOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-100 rounded-xl cursor-pointer"
              >
                Batal
              </button>
              <button
                onClick={handleDeleteConfirm}
                disabled={isSubmitting}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-rose-600 hover:bg-rose-700 text-white rounded-xl disabled:opacity-50 cursor-pointer"
              >
                {isSubmitting && <Loader2 size={14} className="animate-spin" />}
                Ya, Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
