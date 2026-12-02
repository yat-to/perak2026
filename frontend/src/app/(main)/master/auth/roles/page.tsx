"use client";
import React, { useState, useEffect } from "react";
import {
  ShieldCheck,
  Users,
  Plus,
  Edit2,
  Trash2,
  Search,
  X,
  Save,
  Loader2,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  CheckSquare
} from "lucide-react";
import toast from "react-hot-toast";
import { useAppStore } from "@/lib/api";

interface KlpRow {
  id: number;
  uraian: string;
}

interface MenuPermissionNode {
  id: number;
  title: string;
  icon?: string;
  route?: string;
  type: number; // 0 = Single, 1 = Multy
  parrent?: number | null;
  menu_klp_list_id?: number | null;
  readx: boolean;
  addx: boolean;
  updatex: boolean;
  deletex: boolean;
  subItem: MenuPermissionNode[];
}

export default function KelompokUsersPage() {
  const token = useAppStore((state) => state.token);
  const urlKlpUsers = useAppStore((state) => state.url.URL_DM_KLP_USERS);
  const fetchSidebarMenu = useAppStore((state) => state.fetchSidebarMenu);

  const [roles, setRoles] = useState<KlpRow[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [cariValue, setCariValue] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  // Modal states
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState<KlpRow | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoadingTree, setIsLoadingTree] = useState(false);

  // Form states
  const [formUraian, setFormUraian] = useState("");
  const [menuTree, setMenuTree] = useState<MenuPermissionNode[]>([]);

  const getAuthHeaders = () => {
    const currentToken = token || (typeof window !== "undefined" ? localStorage.getItem("token") : "");
    return {
      "Content-Type": "application/json",
      Authorization: `kikensbatara ${currentToken}`,
    };
  };

  // Normalisasi tree agar selalu punya boolean & subItem array (mencegah error forEach di backend)
  const normalizeTree = (items: any[]): MenuPermissionNode[] => {
    return (items || []).map((it) => ({
      ...it,
      readx: Boolean(it.readx),
      addx: Boolean(it.addx),
      updatex: Boolean(it.updatex),
      deletex: Boolean(it.deletex),
      subItem: Array.isArray(it.subItem) ? normalizeTree(it.subItem) : [],
    }));
  };

  // =========================================================================
  // READ: Ambil Daftar Kelompok Users
  // =========================================================================
  const fetchRoles = async (targetPage = page, query = cariValue) => {
    setIsLoading(true);
    try {
      const res = await fetch(`${urlKlpUsers}view`, {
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

      if (typeof resData === "string") {
        toast.error(resData);
        setRoles([]);
      } else if (resData && Array.isArray(resData.data)) {
        setRoles(resData.data);
        setTotalPages(resData.jml_data || 1);
        setTotalCount(resData.total ?? resData.data.length);
      } else {
        setRoles([]);
      }
    } catch (err: any) {
      console.error("Gagal memuat kelompok users:", err);
      toast.error("Gagal memuat daftar kelompok users.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchRoles(page, cariValue);
  }, [page]);

  const filteredRoles = roles.filter((r) =>
    !cariValue.trim() ? true : (r.uraian || "").toLowerCase().includes(cariValue.toLowerCase())
  );

  // =========================================================================
  // HELPER: Toggle Checkbox di Tree Menu
  // =========================================================================
  const updateNodePermission = (
    nodes: MenuPermissionNode[],
    targetId: number,
    field: "readx" | "addx" | "updatex" | "deletex",
    value: boolean
  ): MenuPermissionNode[] => {
    return nodes.map((node) => {
      if (node.id === targetId) {
        const updated: MenuPermissionNode = { ...node, [field]: value };
        // Jika readx dimatikan, matikan juga add/update/delete
        if (field === "readx" && !value) {
          updated.addx = false;
          updated.updatex = false;
          updated.deletex = false;
        }
        // Jika readx diubah pada parent menu, ikutkan ke subItem agar praktis
        if (field === "readx" && node.subItem.length > 0) {
          const cascade = (children: MenuPermissionNode[]): MenuPermissionNode[] =>
            children.map((c) => ({
              ...c,
              readx: value,
              addx: value ? c.addx : false,
              updatex: value ? c.updatex : false,
              deletex: value ? c.deletex : false,
              subItem: cascade(c.subItem),
            }));
          updated.subItem = cascade(node.subItem);
        }
        return updated;
      }
      if (node.subItem.length > 0) {
        return {
          ...node,
          subItem: updateNodePermission(node.subItem, targetId, field, value),
        };
      }
      return node;
    });
  };

  const setAllPermissions = (checked: boolean) => {
    const applyAll = (nodes: MenuPermissionNode[]): MenuPermissionNode[] =>
      nodes.map((n) => ({
        ...n,
        readx: checked,
        addx: checked,
        updatex: checked,
        deletex: checked,
        subItem: applyAll(n.subItem),
      }));
    setMenuTree(applyAll(menuTree));
  };

  // =========================================================================
  // CREATE: Buka Modal Tambah & Submit
  // =========================================================================
  const openAddModal = async () => {
    setFormUraian("");
    setMenuTree([]);
    setIsAddOpen(true);
    setIsLoadingTree(true);
    try {
      const res = await fetch(`${urlKlpUsers}listAdd`, {
        method: "GET",
        headers: getAuthHeaders(),
      });
      if (!res.ok) throw new Error(`Status ${res.status}`);
      const data = await res.json();
      setMenuTree(normalizeTree(Array.isArray(data) ? data : []));
    } catch (err) {
      toast.error("Gagal memuat daftar menu.");
    } finally {
      setIsLoadingTree(false);
    }
  };

  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formUraian.trim()) {
      toast.error("Nama Kelompok Pengguna wajib diisi!");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch(`${urlKlpUsers}addData`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({
          form: { uraian: formUraian.trim() },
          list_menu: menuTree,
        }),
      });

      if (!res.ok) throw new Error(`Status ${res.status}`);
      toast.success(`Kelompok "${formUraian.trim()}" berhasil ditambahkan!`);
      setIsAddOpen(false);
      fetchRoles(1, cariValue);
    } catch (err: any) {
      toast.error(err.message || "Gagal menambah kelompok users.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // =========================================================================
  // UPDATE: Buka Modal Edit & Submit
  // =========================================================================
  const openEditModal = async (role: KlpRow) => {
    setSelectedRole(role);
    setFormUraian(role.uraian || "");
    setMenuTree([]);
    setIsEditOpen(true);
    setIsLoadingTree(true);
    try {
      const res = await fetch(`${urlKlpUsers}listEdit`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({ menu_klp_id: role.id }),
      });
      if (!res.ok) throw new Error(`Status ${res.status}`);
      const data = await res.json();
      setMenuTree(normalizeTree(Array.isArray(data) ? data : []));
    } catch (err) {
      toast.error("Gagal memuat daftar hak akses menu.");
    } finally {
      setIsLoadingTree(false);
    }
  };

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRole) return;
    if (!formUraian.trim()) {
      toast.error("Nama Kelompok Pengguna wajib diisi!");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch(`${urlKlpUsers}editData`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({
          form: { id: selectedRole.id, uraian: formUraian.trim() },
          list_menu: menuTree,
        }),
      });

      if (!res.ok) throw new Error(`Status ${res.status}`);
      toast.success(`Hak akses kelompok "${formUraian.trim()}" berhasil diperbarui!`);
      setIsEditOpen(false);
      fetchRoles(page, cariValue);
      fetchSidebarMenu();
    } catch (err: any) {
      toast.error(err.message || "Gagal memperbarui kelompok users.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // =========================================================================
  // DELETE: Hapus Kelompok Users
  // =========================================================================
  const handleDeleteConfirm = async () => {
    if (!selectedRole) return;
    setIsSubmitting(true);
    try {
      const res = await fetch(`${urlKlpUsers}removeData`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({ id: selectedRole.id }),
      });
      if (!res.ok) throw new Error(`Status ${res.status}`);
      toast.success(`Kelompok "${selectedRole.uraian}" berhasil dihapus.`);
      setIsDeleteOpen(false);
      fetchRoles(page, cariValue);
    } catch (err: any) {
      toast.error(err.message || "Gagal menghapus kelompok users.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // =========================================================================
  // RENDER TREE CHECKBOX MENU
  // =========================================================================
  const renderMenuTree = (nodes: MenuPermissionNode[], level = 0) => {
    return (
      <div className={`space-y-1.5 ${level > 0 ? "ml-6 pl-3 border-l-2 border-indigo-100 mt-1.5" : ""}`}>
        {nodes.map((node) => (
          <div key={node.id} className="rounded-xl border border-gray-100 bg-gray-50/50 p-2.5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              {/* Checkbox Akses Menu (readx) */}
              <label className="flex items-center gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={node.readx}
                  onChange={(e) =>
                    setMenuTree((prev) => updateNodePermission(prev, node.id, "readx", e.target.checked))
                  }
                  className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                />
                {node.icon && (
                  <span className="material-icons text-gray-500" style={{ fontSize: "16px" }}>
                    {node.icon}
                  </span>
                )}
                <span className={`text-xs ${level === 0 ? "font-bold text-gray-900" : "font-semibold text-gray-700"}`}>
                  {node.title}
                </span>
                {node.route && (
                  <span className="text-[10px] font-mono text-gray-400">({node.route})</span>
                )}
              </label>

              {/* Checkbox CRUD Granular (Add, Edit, Delete) */}
              {node.type === 0 && (
                <div className="flex items-center gap-3 pl-6 sm:pl-0 text-[11px] text-gray-600">
                  <label className="inline-flex items-center gap-1 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={node.addx}
                      disabled={!node.readx}
                      onChange={(e) =>
                        setMenuTree((prev) => updateNodePermission(prev, node.id, "addx", e.target.checked))
                      }
                      className="rounded text-emerald-600 w-3.5 h-3.5 cursor-pointer disabled:opacity-40"
                    />
                    <span>Tambah</span>
                  </label>
                  <label className="inline-flex items-center gap-1 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={node.updatex}
                      disabled={!node.readx}
                      onChange={(e) =>
                        setMenuTree((prev) => updateNodePermission(prev, node.id, "updatex", e.target.checked))
                      }
                      className="rounded text-amber-600 w-3.5 h-3.5 cursor-pointer disabled:opacity-40"
                    />
                    <span>Edit</span>
                  </label>
                  <label className="inline-flex items-center gap-1 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={node.deletex}
                      disabled={!node.readx}
                      onChange={(e) =>
                        setMenuTree((prev) => updateNodePermission(prev, node.id, "deletex", e.target.checked))
                      }
                      className="rounded text-rose-600 w-3.5 h-3.5 cursor-pointer disabled:opacity-40"
                    />
                    <span>Hapus</span>
                  </label>
                </div>
              )}
            </div>

            {node.subItem && node.subItem.length > 0 && renderMenuTree(node.subItem, level + 1)}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-5 rounded-2xl border border-gray-100 shadow-xs">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-full mb-1">
            <ShieldCheck size={14} className="text-indigo-600" /> Data Master • Kelompok Users (RBAC)
          </div>
          <h1 className="text-xl font-bold text-gray-900 tracking-tight">
            Kelompok Users & Hak Akses Menu
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Atur level akses kelompok pengguna dan centang menu aplikasi yang boleh diakses.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold shadow-xs transition-colors cursor-pointer self-start sm:self-auto"
        >
          <Plus size={16} /> Tambah Kelompok
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-xs flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Cari nama kelompok pengguna..."
            value={cariValue}
            onChange={(e) => setCariValue(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-gray-900"
          />
        </div>
        <div className="text-xs text-gray-500 font-medium">
          Total: <span className="font-bold text-gray-900">{totalCount}</span> Kelompok
        </div>
      </div>

      {/* Tabel Kelompok Users */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/80 border-b border-gray-100 text-[11px] font-semibold text-gray-500 uppercase tracking-wider">
                <th className="py-3.5 px-4 w-14 text-center">No</th>
                <th className="py-3.5 px-4 w-24">ID Klp</th>
                <th className="py-3.5 px-4">Nama Kelompok Pengguna</th>
                <th className="py-3.5 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-xs">
              {isLoading ? (
                <tr>
                  <td colSpan={4} className="py-12 text-center text-gray-400">
                    <div className="flex flex-col items-center gap-2">
                      <Loader2 size={24} className="animate-spin text-indigo-600" />
                      <span>Memuat data kelompok users...</span>
                    </div>
                  </td>
                </tr>
              ) : filteredRoles.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-12 text-center text-gray-400">
                    <div className="flex flex-col items-center gap-2">
                      <Users size={28} className="text-gray-300" />
                      <span>Belum ada data kelompok pengguna.</span>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredRoles.map((role, idx) => (
                  <tr key={role.id} className="hover:bg-gray-50/70 transition-colors">
                    <td className="py-3.5 px-4 text-center text-gray-500 font-medium">
                      {(page - 1) * 10 + idx + 1}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="font-mono text-[11px] font-semibold bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded">
                        #{role.id}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-gray-900">{role.uraian}</td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          onClick={() => openEditModal(role)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors cursor-pointer"
                        >
                          <Edit2 size={14} /> Edit & Hak Akses
                        </button>
                        <button
                          onClick={() => {
                            setSelectedRole(role);
                            setIsDeleteOpen(true);
                          }}
                          className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                          title="Hapus Kelompok"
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
                className="p-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft size={15} />
              </button>
              <button
                disabled={page >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="p-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-40 cursor-pointer"
              >
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* =================================================================== */}
      {/* MODAL TAMBAH / EDIT KELOMPOK USERS */}
      {/* =================================================================== */}
      {(isAddOpen || isEditOpen) && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full overflow-hidden flex flex-col max-h-[90vh]">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <CheckSquare size={18} className="text-indigo-600" />
                <h2 className="text-sm font-bold text-gray-900">
                  {isAddOpen ? "Tambah Kelompok Users" : `Edit Kelompok: ${selectedRole?.uraian}`}
                </h2>
              </div>
              <button
                onClick={() => {
                  setIsAddOpen(false);
                  setIsEditOpen(false);
                }}
                className="text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <form
              onSubmit={isAddOpen ? handleAddSubmit : handleEditSubmit}
              className="flex-1 overflow-y-auto p-6 space-y-5"
            >
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Nama Kelompok (Nama Klp) *
                </label>
                <input
                  type="text"
                  required
                  value={formUraian}
                  onChange={(e) => setFormUraian(e.target.value)}
                  placeholder="Contoh: Administrator, Verifikator AK-1, Pendaftar"
                  className="w-full px-3.5 py-2.5 text-xs border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-gray-900"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-semibold text-gray-700">
                    Daftar Menu & Hak Akses (Centang menu yang dapat diakses)
                  </label>
                  <div className="flex items-center gap-2 text-[11px]">
                    <button
                      type="button"
                      onClick={() => setAllPermissions(true)}
                      className="text-indigo-600 hover:underline font-semibold cursor-pointer"
                    >
                      Centang Semua
                    </button>
                    <span className="text-gray-300">|</span>
                    <button
                      type="button"
                      onClick={() => setAllPermissions(false)}
                      className="text-gray-500 hover:underline font-semibold cursor-pointer"
                    >
                      Kosongkan
                    </button>
                  </div>
                </div>

                {isLoadingTree ? (
                  <div className="py-10 text-center text-xs text-gray-400 flex flex-col items-center gap-2 border border-dashed border-gray-200 rounded-xl">
                    <Loader2 size={20} className="animate-spin text-indigo-600" />
                    <span>Memuat struktur menu...</span>
                  </div>
                ) : menuTree.length === 0 ? (
                  <div className="py-8 text-center text-xs text-gray-400 border border-dashed border-gray-200 rounded-xl">
                    Belum ada data menu.
                  </div>
                ) : (
                  <div className="space-y-2">{renderMenuTree(menuTree)}</div>
                )}
              </div>

              <div className="pt-3 flex items-center justify-end gap-2 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => {
                    setIsAddOpen(false);
                    setIsEditOpen(false);
                  }}
                  className="px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-100 rounded-xl cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting || isLoadingTree}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
                  Simpan Kelompok
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODAL HAPUS KELOMPOK */}
      {/* =================================================================== */}
      {isDeleteOpen && selectedRole && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-6 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
              <AlertCircle size={24} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900">Hapus Kelompok Users?</h3>
              <p className="text-xs text-gray-500 mt-1">
                Kelompok <strong>{selectedRole.uraian}</strong> beserta seluruh aturan hak aksesnya akan dihapus.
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
