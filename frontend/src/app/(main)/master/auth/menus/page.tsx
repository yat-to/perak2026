"use client";
import React, { useState, useEffect } from "react";
import {
  Layers,
  Plus,
  Edit2,
  Trash2,
  ArrowUp,
  ArrowDown,
  Search,
  X,
  Save,
  Loader2,
  AlertCircle,
  ExternalLink,
  FolderTree
} from "lucide-react";
import toast from "react-hot-toast";
import { useAppStore } from "@/lib/api";

interface MenuDbRow {
  id: number;
  title: string;
  icon: string;
  color: string;
  route: string;
  type: number; // 0 = Single Menu, 1 = Multy Menu
  jenis: number;
  parrent: number | null;
  urutan: number;
  subItem?: MenuDbRow[];
}

interface FlatMenuRow extends MenuDbRow {
  level: number;
  parentTitle: string;
}

const POPULAR_MATERIAL_ICONS = [
  "home",
  "dashboard",
  "newspaper",
  "assignment",
  "work",
  "people",
  "badge",
  "verified_user",
  "print",
  "bar_chart",
  "description",
  "settings",
  "admin_panel_settings",
  "account_circle",
  "folder",
  "list_alt",
  "spatial_tracking",
  "business"
];

export default function MenuListPage() {
  const token = useAppStore((state) => state.token);
  const urlMenu = useAppStore((state) => state.url.URL_DM_MENU);
  const fetchSidebarMenu = useAppStore((state) => state.fetchSidebarMenu);

  const [rawTree, setRawTree] = useState<MenuDbRow[]>([]);
  const [flatMenus, setFlatMenus] = useState<FlatMenuRow[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");

  // Modals
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedMenu, setSelectedMenu] = useState<FlatMenuRow | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form State
  const [formTitle, setFormTitle] = useState("");
  const [formIcon, setFormIcon] = useState("home");
  const [formColor, setFormColor] = useState("#2563eb");
  const [formRoute, setFormRoute] = useState("");
  const [formType, setFormType] = useState<number>(0); // 0 = Single Menu, 1 = Multy Menu
  const [formParrent, setFormParrent] = useState<string>(""); // "" -> null
  const [formUrutan, setFormUrutan] = useState<number>(1);

  const getAuthHeaders = () => {
    const currentToken = token || (typeof window !== "undefined" ? localStorage.getItem("token") : "");
    return {
      "Content-Type": "application/json",
      Authorization: `kikensbatara ${currentToken}`,
    };
  };

  // Flatten nested tree dari backend menjadi baris tabel dengan level indentasi
  const flattenTree = (items: MenuDbRow[], parentTitle = "Root", level = 0): FlatMenuRow[] => {
    let result: FlatMenuRow[] = [];
    const sorted = [...(items || [])].sort((a, b) => (a.urutan ?? 0) - (b.urutan ?? 0));
    for (const item of sorted) {
      result.push({ ...item, level, parentTitle });
      if (item.subItem && item.subItem.length > 0) {
        result = result.concat(flattenTree(item.subItem, item.title, level + 1));
      }
    }
    return result;
  };

  // =========================================================================
  // READ: Ambil Daftar Menu (/view)
  // =========================================================================
  const fetchMenus = async () => {
    setIsLoading(true);
    try {
      const res = await fetch(`${urlMenu}view`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({}),
      });
      if (!res.ok) throw new Error(`Status ${res.status}`);
      const data = await res.json();

      if (typeof data === "string") {
        toast.error(data);
        setRawTree([]);
        setFlatMenus([]);
      } else if (Array.isArray(data)) {
        setRawTree(data);
        setFlatMenus(flattenTree(data));
      } else {
        setRawTree([]);
        setFlatMenus([]);
      }
    } catch (err) {
      console.error("Gagal memuat menu list:", err);
      toast.error("Gagal memuat daftar menu dari server.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMenus();
  }, []);

  const filteredMenus = flatMenus.filter(
    (m) =>
      !search.trim() ||
      (m.title || "").toLowerCase().includes(search.toLowerCase()) ||
      (m.route || "").toLowerCase().includes(search.toLowerCase()) ||
      (m.icon || "").toLowerCase().includes(search.toLowerCase())
  );

  // Kandidat Parent Menu (hanya menu bertipe Multy Menu / type === 1)
  const parentOptions = flatMenus.filter((m) => m.type === 1 && m.id !== selectedMenu?.id);

  // =========================================================================
  // CREATE: Tambah Menu Baru (/addData)
  // =========================================================================
  const openAddModal = () => {
    setSelectedMenu(null);
    setFormTitle("");
    setFormIcon("article");
    setFormColor("#2563eb");
    setFormRoute("");
    setFormType(0);
    setFormParrent("");
    setFormUrutan(flatMenus.length + 1);
    setIsAddOpen(true);
  };

  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim()) {
      toast.error("Nama Menu wajib diisi!");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch(`${urlMenu}addData`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({
          title: formTitle.trim(),
          icon: formIcon.trim(),
          color: formColor.trim(),
          route: formType === 0 ? formRoute.trim() : "",
          type: Number(formType),
          jenis: 1,
          parrent: formParrent ? Number(formParrent) : null,
          urutan: Number(formUrutan) || 1,
        }),
      });

      if (!res.ok) throw new Error(`Status ${res.status}`);
      const resData = await res.json().catch(() => ({}));
      if (typeof resData === "string") {
        throw new Error(resData);
      }

      toast.success(`Menu "${formTitle.trim()}" berhasil ditambahkan!`);
      setIsAddOpen(false);
      await fetchMenus();
      fetchSidebarMenu();
    } catch (err: any) {
      toast.error(err.message || "Gagal menambah menu.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // =========================================================================
  // UPDATE: Edit Menu (/editData)
  // =========================================================================
  const openEditModal = (m: FlatMenuRow) => {
    setSelectedMenu(m);
    setFormTitle(m.title || "");
    setFormIcon(m.icon || "");
    setFormColor(m.color || "#2563eb");
    setFormRoute(m.route || "");
    setFormType(Number(m.type ?? 0));
    setFormParrent(m.parrent ? String(m.parrent) : "");
    setFormUrutan(Number(m.urutan ?? 1));
    setIsEditOpen(true);
  };

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMenu) return;
    if (!formTitle.trim()) {
      toast.error("Nama Menu wajib diisi!");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch(`${urlMenu}editData`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({
          id: selectedMenu.id,
          title: formTitle.trim(),
          icon: formIcon.trim(),
          color: formColor.trim(),
          route: formType === 0 ? formRoute.trim() : "",
          type: Number(formType),
          jenis: selectedMenu.jenis ?? 1,
          parrent: formParrent ? Number(formParrent) : null,
          urutan: Number(formUrutan) || 1,
        }),
      });

      if (!res.ok) throw new Error(`Status ${res.status}`);
      const resData = await res.json().catch(() => ({}));
      if (typeof resData === "string") {
        throw new Error(resData);
      }

      toast.success(`Menu "${formTitle.trim()}" berhasil diperbarui!`);
      setIsEditOpen(false);
      await fetchMenus();
      fetchSidebarMenu();
    } catch (err: any) {
      toast.error(err.message || "Gagal memperbarui menu.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // =========================================================================
  // QUICK REORDER: Geser Urutan Atas / Bawah (Dinamis)
  // =========================================================================
  const handleMoveOrder = async (item: FlatMenuRow, direction: "up" | "down") => {
    // Cari saudara (siblings) dengan parrent yang sama
    const siblings = flatMenus
      .filter((m) => (m.parrent ?? null) === (item.parrent ?? null))
      .sort((a, b) => (a.urutan ?? 0) - (b.urutan ?? 0));

    const idx = siblings.findIndex((s) => s.id === item.id);
    const swapIdx = direction === "up" ? idx - 1 : idx + 1;
    if (swapIdx < 0 || swapIdx >= siblings.length) return;

    const target = siblings[swapIdx];
    const newOrderItem = target.urutan === item.urutan ? (direction === "up" ? item.urutan - 1 : item.urutan + 1) : target.urutan;
    const newOrderTarget = item.urutan;

    try {
      await Promise.all([
        fetch(`${urlMenu}editData`, {
          method: "POST",
          headers: getAuthHeaders(),
          body: JSON.stringify({
            id: item.id,
            title: item.title,
            icon: item.icon || "",
            color: item.color || "",
            route: item.route || "",
            type: item.type,
            jenis: item.jenis ?? 1,
            parrent: item.parrent ?? null,
            urutan: newOrderItem,
          }),
        }),
        fetch(`${urlMenu}editData`, {
          method: "POST",
          headers: getAuthHeaders(),
          body: JSON.stringify({
            id: target.id,
            title: target.title,
            icon: target.icon || "",
            color: target.color || "",
            route: target.route || "",
            type: target.type,
            jenis: target.jenis ?? 1,
            parrent: target.parrent ?? null,
            urutan: newOrderTarget,
          }),
        }),
      ]);

      toast.success("Urutan menu diperbarui!");
      await fetchMenus();
      fetchSidebarMenu();
    } catch (err) {
      toast.error("Gagal mengubah urutan menu.");
    }
  };

  // =========================================================================
  // DELETE: Hapus Menu (/removeData)
  // =========================================================================
  const handleDeleteConfirm = async () => {
    if (!selectedMenu) return;
    setIsSubmitting(true);
    try {
      const res = await fetch(`${urlMenu}removeData`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({ id: selectedMenu.id }),
      });
      if (!res.ok) throw new Error(`Status ${res.status}`);
      toast.success(`Menu "${selectedMenu.title}" berhasil dihapus.`);
      setIsDeleteOpen(false);
      await fetchMenus();
      fetchSidebarMenu();
    } catch (err: any) {
      toast.error(err.message || "Gagal menghapus menu.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-5 rounded-2xl border border-gray-100 shadow-xs">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full mb-1">
            <Layers size={14} className="text-emerald-600" /> Data Master • Navigasi Dinamis
          </div>
          <h1 className="text-xl font-bold text-gray-900 tracking-tight">
            Pengaturan Menu Sidebar (Menu List)
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Kelola struktur menu, ikon Material Icons, warna, route, tipe menu, serta urutan tampil di sidebar secara dinamis.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold shadow-xs transition-colors cursor-pointer self-start sm:self-auto"
        >
          <Plus size={16} /> Tambah Menu Baru
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-xs flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Cari nama menu, route, atau icon..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-gray-900"
          />
        </div>
        <div className="text-xs text-gray-500 font-medium">
          Total: <span className="font-bold text-gray-900">{flatMenus.length}</span> Item Menu
        </div>
      </div>

      {/* Tabel Menu List */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/80 border-b border-gray-100 text-[11px] font-semibold text-gray-500 uppercase tracking-wider">
                <th className="py-3.5 px-4 w-24 text-center">No. Urut</th>
                <th className="py-3.5 px-4">Nama Menu</th>
                <th className="py-3.5 px-4">Icon & Warna</th>
                <th className="py-3.5 px-4">Route</th>
                <th className="py-3.5 px-4">Type</th>
                <th className="py-3.5 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-xs">
              {isLoading ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-gray-400">
                    <div className="flex flex-col items-center gap-2">
                      <Loader2 size={24} className="animate-spin text-emerald-600" />
                      <span>Memuat struktur menu...</span>
                    </div>
                  </td>
                </tr>
              ) : filteredMenus.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-gray-400">
                    <div className="flex flex-col items-center gap-2">
                      <FolderTree size={28} className="text-gray-300" />
                      <span>Belum ada data menu.</span>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredMenus.map((m) => (
                  <tr key={m.id} className="hover:bg-gray-50/70 transition-colors">
                    {/* No. Urut + Tombol Naik/Turun */}
                    <td className="py-3 px-4 text-center">
                      <div className="inline-flex items-center gap-1 bg-gray-100 rounded-lg px-2 py-1">
                        <span className="font-mono font-bold text-gray-800 w-5 text-center">{m.urutan}</span>
                        <div className="flex flex-col">
                          <button
                            onClick={() => handleMoveOrder(m, "up")}
                            title="Geser ke Atas"
                            className="text-gray-500 hover:text-emerald-600 cursor-pointer leading-none"
                          >
                            <ArrowUp size={11} />
                          </button>
                          <button
                            onClick={() => handleMoveOrder(m, "down")}
                            title="Geser ke Bawah"
                            className="text-gray-500 hover:text-emerald-600 cursor-pointer leading-none"
                          >
                            <ArrowDown size={11} />
                          </button>
                        </div>
                      </div>
                    </td>

                    {/* Nama Menu dengan Indentasi Hierarki */}
                    <td className="py-3 px-4">
                      <div
                        className="flex items-center gap-2"
                        style={{ paddingLeft: `${m.level * 20}px` }}
                      >
                        {m.level > 0 && <span className="text-gray-300 font-mono">└─</span>}
                        <div>
                          <div className="font-semibold text-gray-900">{m.title}</div>
                          {m.level > 0 && (
                            <div className="text-[10px] text-gray-400">Induk: {m.parentTitle}</div>
                          )}
                        </div>
                      </div>
                    </td>

                    {/* Material Icon & Color */}
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <span
                          className="material-icons p-1.5 rounded-lg bg-gray-100"
                          style={{ fontSize: "18px", color: m.color || "#374151" }}
                        >
                          {m.icon || "circle"}
                        </span>
                        <div className="flex flex-col">
                          <span className="font-mono text-[11px] text-gray-700">{m.icon || "-"}</span>
                          {m.color && (
                            <span className="text-[10px] font-mono text-gray-400">{m.color}</span>
                          )}
                        </div>
                      </div>
                    </td>

                    {/* Route */}
                    <td className="py-3 px-4">
                      {m.route ? (
                        <span className="font-mono text-[11px] bg-blue-50 text-blue-700 px-2 py-0.5 rounded">
                          {m.route}
                        </span>
                      ) : (
                        <span className="text-gray-400 italic">-</span>
                      )}
                    </td>

                    {/* Type */}
                    <td className="py-3 px-4">
                      {m.type === 1 ? (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-purple-100 text-purple-700">
                          Multy Menu
                        </span>
                      ) : (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-100 text-emerald-700">
                          Single Menu
                        </span>
                      )}
                    </td>

                    {/* Aksi */}
                    <td className="py-3 px-4 text-right">
                      <div className="inline-flex items-center gap-1">
                        <button
                          onClick={() => openEditModal(m)}
                          title="Edit Menu"
                          className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                        >
                          <Edit2 size={15} />
                        </button>
                        <button
                          onClick={() => {
                            setSelectedMenu(m);
                            setIsDeleteOpen(true);
                          }}
                          title="Hapus Menu"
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
      </div>

      {/* =================================================================== */}
      {/* MODAL TAMBAH / EDIT MENU */}
      {/* =================================================================== */}
      {(isAddOpen || isEditOpen) && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-lg w-full overflow-hidden flex flex-col max-h-[90vh]">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <Layers size={18} className="text-emerald-600" />
                <h2 className="text-sm font-bold text-gray-900">
                  {isAddOpen ? "Tambah Menu Baru" : `Edit Menu: ${selectedMenu?.title}`}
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
              className="flex-1 overflow-y-auto p-6 space-y-4"
            >
              {/* Nama Menu */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Nama Menu *</label>
                <input
                  type="text"
                  required
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="Contoh: Dashboard, Data Master, Berita"
                  className="w-full px-3.5 py-2 text-xs border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-gray-900"
                />
              </div>

              {/* Type & No Urut */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Type Menu *</label>
                  <select
                    value={formType}
                    onChange={(e) => setFormType(Number(e.target.value))}
                    className="w-full px-3.5 py-2 text-xs border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-gray-900 bg-white"
                  >
                    <option value={0}>Single Menu</option>
                    <option value={1}>Multy Menu (Punya Submenu)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">No. Urut *</label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={formUrutan}
                    onChange={(e) => setFormUrutan(Number(e.target.value))}
                    className="w-full px-3.5 py-2 text-xs border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-gray-900"
                  />
                </div>
              </div>

              {/* Parent Menu & Route */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Parent / Induk Menu</label>
                  <select
                    value={formParrent}
                    onChange={(e) => setFormParrent(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-gray-900 bg-white"
                  >
                    <option value="">Root (Menu Utama)</option>
                    {parentOptions.map((p) => (
                      <option key={p.id} value={String(p.id)}>
                        {"— ".repeat(p.level)}{p.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Route {formType === 0 ? "*" : "(Opsional untuk Multy Menu)"}
                  </label>
                  <input
                    type="text"
                    required={formType === 0}
                    disabled={formType === 1}
                    value={formType === 1 ? "" : formRoute}
                    onChange={(e) => setFormRoute(e.target.value)}
                    placeholder={formType === 1 ? "Tidak perlu route" : "/contoh-route"}
                    className="w-full px-3.5 py-2 text-xs border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-gray-900 disabled:bg-gray-100 disabled:text-gray-400"
                  />
                </div>
              </div>

              {/* Icon (Material Icons) + Color */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-semibold text-gray-700">Icon (Material Icons)</label>
                    <a
                      href="https://fonts.google.com/icons?selected=Material+Icons"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[10px] font-semibold text-blue-600 hover:underline"
                    >
                      Cari Icon <ExternalLink size={10} />
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-9 h-9 rounded-xl border border-gray-200 bg-gray-50 flex items-center justify-center shrink-0">
                      <span
                        className="material-icons"
                        style={{ fontSize: "20px", color: formColor || "#374151" }}
                      >
                        {formIcon || "circle"}
                      </span>
                    </div>
                    <input
                      type="text"
                      value={formIcon}
                      onChange={(e) => setFormIcon(e.target.value)}
                      placeholder="home, settings, people..."
                      className="w-full px-3 py-2 text-xs font-mono border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-gray-900"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Color</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={formColor.startsWith("#") && formColor.length === 7 ? formColor : "#2563eb"}
                      onChange={(e) => setFormColor(e.target.value)}
                      className="w-9 h-9 p-0.5 rounded-xl border border-gray-300 cursor-pointer bg-white shrink-0"
                    />
                    <input
                      type="text"
                      value={formColor}
                      onChange={(e) => setFormColor(e.target.value)}
                      placeholder="#2563eb atau primary"
                      className="w-full px-3 py-2 text-xs font-mono border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-gray-900"
                    />
                  </div>
                </div>
              </div>

              {/* Quick Pick Material Icons */}
              <div>
                <div className="text-[11px] font-medium text-gray-500 mb-1.5">Pilih Cepat Material Icon:</div>
                <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto p-2 bg-gray-50 rounded-xl border border-gray-200">
                  {POPULAR_MATERIAL_ICONS.map((ic) => (
                    <button
                      key={ic}
                      type="button"
                      onClick={() => setFormIcon(ic)}
                      title={ic}
                      className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] border transition-colors cursor-pointer ${
                        formIcon === ic
                          ? "bg-emerald-600 text-white border-emerald-600"
                          : "bg-white text-gray-700 border-gray-200 hover:border-emerald-400"
                      }`}
                    >
                      <span className="material-icons" style={{ fontSize: "14px" }}>
                        {ic}
                      </span>
                      <span className="font-mono">{ic}</span>
                    </button>
                  ))}
                </div>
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
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
                  Simpan Menu
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODAL HAPUS MENU */}
      {/* =================================================================== */}
      {isDeleteOpen && selectedMenu && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-6 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
              <AlertCircle size={24} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900">Hapus Menu?</h3>
              <p className="text-xs text-gray-500 mt-1">
                Menu <strong>{selectedMenu.title}</strong> akan dihapus permanen dari daftar navigasi.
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
