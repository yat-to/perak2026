"use client";
import React, { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import "react-quill-new/dist/quill.snow.css";
import {
  Newspaper,
  Calendar,
  Search,
  Plus,
  Edit3,
  Trash2,
  Eye,
  Upload,
  X,
  RotateCcw,
  Sparkles,
  FileText,
  AlertCircle,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Image as ImageIcon
} from "lucide-react";
import toast from "react-hot-toast";
import { useAppStore, BASE_URL } from "@/lib/api";
import { beritaList as mockBeritaList } from "@/data/ak1Data";

// Interface Data Berita
export interface BeritaItem {
  id: string;
  judul: string;
  sumber: string;
  deskripsi: string;
  isi: string;
  file?: string;
  createBy?: string;
  createAt?: string;
  editeBy?: string;
  editeAt?: string;
  tanggal?: string;
  penulis?: string;
}

// Dynamic import ReactQuill agar aman dari SSR window is not defined
const ReactQuill = dynamic(() => import("react-quill-new"), {
  ssr: false,
  loading: () => (
    <div className="h-44 bg-gray-50 border border-gray-200 rounded-xl animate-pulse flex items-center justify-center text-xs text-gray-400">
      Memuat Editor Quill...
    </div>
  ),
});

// Konfigurasi Toolbar Quill Editor
const quillModules = {
  toolbar: [
    [{ header: [1, 2, 3, false] }],
    ["bold", "italic", "underline", "strike"],
    [{ list: "ordered" }, { list: "bullet" }],
    ["blockquote", "code-block"],
    [{ align: [] }],
    ["link", "clean"],
  ],
};

const quillFormats = [
  "header",
  "bold",
  "italic",
  "underline",
  "strike",
  "list",
  "bullet",
  "blockquote",
  "code-block",
  "align",
  "link",
];

// =========================================================================
// Komponen Quill Editor untuk Isi Berita
// =========================================================================
interface QuillEditorProps {
  value: string;
  onChange: (content: string) => void;
  placeholder?: string;
}

const QuillEditor: React.FC<QuillEditorProps> = ({ value, onChange, placeholder }) => {
  return (
    <div className="quill-editor-wrapper text-xs">
      <ReactQuill
        theme="snow"
        value={value}
        onChange={onChange}
        modules={quillModules}
        formats={quillFormats}
        placeholder={placeholder || "Tuliskan isi berita lengkap di sini..."}
        className="bg-white rounded-xl text-black"
      />
      <style jsx global>{`
        .quill-editor-wrapper .ql-toolbar.ql-snow {
          border-top-left-radius: 0.75rem;
          border-top-right-radius: 0.75rem;
          border-color: #d1d5db;
          background-color: #f9fafb;
          padding: 6px 8px;
        }
        .quill-editor-wrapper .ql-container.ql-snow {
          border-bottom-left-radius: 0.75rem;
          border-bottom-right-radius: 0.75rem;
          border-color: #d1d5db;
          font-family: inherit;
          min-height: 160px;
          background-color: #ffffff;
          color: #000000 !important;
        }
        .quill-editor-wrapper .ql-editor {
          min-height: 160px;
          max-height: 280px;
          overflow-y: auto;
          font-size: 0.875rem;
          line-height: 1.6;
          color: #000000 !important;
        }
        .quill-editor-wrapper .ql-editor p,
        .quill-editor-wrapper .ql-editor span,
        .quill-editor-wrapper .ql-editor h1,
        .quill-editor-wrapper .ql-editor h2,
        .quill-editor-wrapper .ql-editor h3,
        .quill-editor-wrapper .ql-editor li,
        .quill-editor-wrapper .ql-editor strong,
        .quill-editor-wrapper .ql-editor em,
        .quill-editor-wrapper .ql-editor blockquote {
          color: #000000 !important;
        }
        .quill-editor-wrapper .ql-editor.ql-blank::before {
          color: #6b7280 !important;
          font-style: normal;
          font-size: 0.8125rem;
        }
      `}</style>
    </div>
  );
};

// =========================================================================
// Halaman Utama Berita (CRUD)
// =========================================================================
export default function BeritaPage() {
  const token = useAppStore((state) => state.token);
  const urlBerita = useAppStore((state) => state.url.URL_BERITA);

  // State List Berita & Pagination
  const [listBerita, setListBerita] = useState<BeritaItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [cariValue, setCariValue] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  // State Modal Form CRUD
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [selectedBerita, setSelectedBerita] = useState<BeritaItem | null>(null);

  // Form State
  const [formJudul, setFormJudul] = useState("");
  const [formSumber, setFormSumber] = useState("");
  const [formDeskripsi, setFormDeskripsi] = useState("");
  const [formIsi, setFormIsi] = useState("");
  const [formFile, setFormFile] = useState<File | null>(null);
  const [formFilePreview, setFormFilePreview] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Helper Format URL Foto Gambar
  const getImageUrl = (item?: BeritaItem | null) => {
    if (!item?.file) {
      return "https://images.unsplash.com/photo-1450133064473-71024230f91b?w=800&auto=format&fit=crop&q=80";
    }
    if (item.file.startsWith("http://") || item.file.startsWith("https://")) {
      return item.file;
    }
    return `${BASE_URL}uploads/${item.file}`;
  };

  // Helper Format Tanggal
  const formatDate = (dateStr?: string) => {
    if (!dateStr) return "Terbaru";
    try {
      const d = new Date(dateStr);
      if (isNaN(d.getTime())) return dateStr;
      return d.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
    } catch {
      return dateStr;
    }
  };

  // =========================================================================
  // READ: Mengambil Data Berita dari Backend API
  // =========================================================================
  const fetchBerita = async (targetPage = page, query = cariValue) => {
    setIsLoading(true);
    try {
      const currentToken = token || (typeof window !== "undefined" ? localStorage.getItem("token") : "");

      const res = await fetch(`${urlBerita}view`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `kikensbatara ${currentToken}`,
        },
        body: JSON.stringify({
          data_ke: targetPage,
          cari_value: query,
          page_limit: 9,
        }),
      });

      if (!res.ok) {
        throw new Error(`Gagal memuat berita: status ${res.status}`);
      }

      const resData = await res.json();

      if (resData && Array.isArray(resData.data)) {
        setListBerita(resData.data);
        setTotalPages(resData.jml_data || 1);
        setTotalCount(resData.total || resData.data.length);
      } else {
        // Fallback jika API mengembalikan struktur kosong
        loadFallbackData(query);
      }
    } catch (err) {
      console.warn("Backend Berita offline / error, memuat fallback berita lokal:", err);
      loadFallbackData(query);
    } finally {
      setIsLoading(false);
    }
  };

  // Fallback ke mock berita jika server backend belum running
  const loadFallbackData = (query: string) => {
    const formatted = mockBeritaList.map((m) => ({
      id: m.id,
      judul: m.judul,
      sumber: m.penulis || "Humas Disnakertrans Konsel",
      deskripsi: m.ringkasan,
      isi: m.konten,
      file: m.gambar,
      createAt: m.tanggal,
    }));

    const filtered = query.trim()
      ? formatted.filter(
          (b) =>
            b.judul.toLowerCase().includes(query.toLowerCase()) ||
            b.deskripsi.toLowerCase().includes(query.toLowerCase())
        )
      : formatted;

    setListBerita(filtered);
    setTotalPages(1);
    setTotalCount(filtered.length);
  };

  useEffect(() => {
    fetchBerita(1, cariValue);
  }, []);

  // Handle Pencarian
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    fetchBerita(1, cariValue);
  };

  // Reset Form State
  const resetForm = () => {
    setFormJudul("");
    setFormSumber("Disnakertrans Konawe Selatan");
    setFormDeskripsi("");
    setFormIsi("");
    setFormFile(null);
    setFormFilePreview("");
    setIsSubmitting(false);
  };

  // Handle Pilih File Gambar
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormFile(file);
      const previewUrl = URL.createObjectURL(file);
      setFormFilePreview(previewUrl);
    }
  };

  // =========================================================================
  // CREATE: Tambah Berita Baru (multipart/form-data)
  // =========================================================================
  const handleOpenAddModal = () => {
    resetForm();
    setIsAddModalOpen(true);
  };

  const handleCreateBerita = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formJudul.trim()) {
      toast.error("Judul berita wajib diisi");
      return;
    }
    if (!formDeskripsi.trim()) {
      toast.error("Deskripsi berita wajib diisi");
      return;
    }
    if (!formIsi.trim()) {
      toast.error("Isi berita wajib diisi");
      return;
    }

    setIsSubmitting(true);
    const currentToken = token || (typeof window !== "undefined" ? localStorage.getItem("token") : "");

    try {
      const formData = new FormData();
      formData.append("judul", formJudul);
      formData.append("sumber", formSumber);
      formData.append("deskripsi", formDeskripsi);
      formData.append("isi", formIsi);
      if (formFile) {
        formData.append("file", formFile);
      }

      const res = await fetch(`${urlBerita}addData`, {
        method: "POST",
        headers: {
          Authorization: `kikensbatara ${currentToken}`,
        },
        body: formData,
      });

      if (!res.ok) {
        throw new Error(`Gagal menyimpan berita: status ${res.status}`);
      }

      toast.success("Berita baru berhasil ditambahkan!");
      setIsAddModalOpen(false);
      resetForm();
      fetchBerita(1, cariValue);
    } catch (err: any) {
      console.warn("Gagal simpan ke backend, menambahkan ke state lokal:", err);
      // Simpan lokal jika backend offline
      const newLocalItem: BeritaItem = {
        id: "BRT-" + Date.now(),
        judul: formJudul,
        sumber: formSumber || "Disnakertrans Konawe Selatan",
        deskripsi: formDeskripsi,
        isi: formIsi,
        file: formFilePreview || "https://images.unsplash.com/photo-1450133064473-71024230f91b?w=800&auto=format&fit=crop&q=80",
        createAt: new Date().toISOString(),
      };
      setListBerita([newLocalItem, ...listBerita]);
      setTotalCount((prev) => prev + 1);
      toast.success("Berita berhasil disimpan (Mode Offline)!");
      setIsAddModalOpen(false);
      resetForm();
    } finally {
      setIsSubmitting(false);
    }
  };

  // =========================================================================
  // UPDATE: Edit Berita
  // =========================================================================
  const handleOpenEditModal = (item: BeritaItem) => {
    setSelectedBerita(item);
    setFormJudul(item.judul);
    setFormSumber(item.sumber || "Disnakertrans Konawe Selatan");
    setFormDeskripsi(item.deskripsi || "");
    setFormIsi(item.isi || "");
    setFormFile(null);
    setFormFilePreview(getImageUrl(item));
    setIsEditModalOpen(true);
  };

  const handleUpdateBerita = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBerita) return;
    if (!formJudul.trim()) {
      toast.error("Judul berita wajib diisi");
      return;
    }

    setIsSubmitting(true);
    const currentToken = token || (typeof window !== "undefined" ? localStorage.getItem("token") : "");

    try {
      const formData = new FormData();
      formData.append("id", selectedBerita.id);
      formData.append("judul", formJudul);
      formData.append("sumber", formSumber);
      formData.append("deskripsi", formDeskripsi);
      formData.append("isi", formIsi);
      formData.append("file_old", selectedBerita.file || "");
      if (formFile) {
        formData.append("file", formFile);
      }

      const res = await fetch(`${urlBerita}editData`, {
        method: "POST",
        headers: {
          Authorization: `kikensbatara ${currentToken}`,
        },
        body: formData,
      });

      if (!res.ok) {
        throw new Error(`Gagal update berita: status ${res.status}`);
      }

      toast.success("Berita berhasil diperbarui!");
      setIsEditModalOpen(false);
      fetchBerita(page, cariValue);
    } catch (err: any) {
      console.warn("Gagal update ke API backend, memperbarui di state lokal:", err);
      setListBerita((prev) =>
        prev.map((b) =>
          b.id === selectedBerita.id
            ? {
                ...b,
                judul: formJudul,
                sumber: formSumber,
                deskripsi: formDeskripsi,
                isi: formIsi,
                file: formFilePreview || b.file,
              }
            : b
        )
      );
      toast.success("Berita berhasil diperbarui (Mode Offline)!");
      setIsEditModalOpen(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  // =========================================================================
  // DELETE: Hapus Berita
  // =========================================================================
  const handleOpenDeleteModal = (item: BeritaItem) => {
    setSelectedBerita(item);
    setIsDeleteModalOpen(true);
  };

  const handleDeleteBerita = async () => {
    if (!selectedBerita) return;
    setIsSubmitting(true);
    const currentToken = token || (typeof window !== "undefined" ? localStorage.getItem("token") : "");

    try {
      const res = await fetch(`${urlBerita}removeData`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `kikensbatara ${currentToken}`,
        },
        body: JSON.stringify({
          id: selectedBerita.id,
          file: selectedBerita.file || "",
        }),
      });

      if (!res.ok) {
        throw new Error(`Gagal menghapus berita: status ${res.status}`);
      }

      toast.success("Berita berhasil dihapus!");
      setIsDeleteModalOpen(false);
      fetchBerita(page, cariValue);
    } catch (err: any) {
      console.warn("Gagal hapus ke backend, menghapus dari state lokal:", err);
      setListBerita((prev) => prev.filter((b) => b.id !== selectedBerita.id));
      setTotalCount((prev) => Math.max(0, prev - 1));
      toast.success("Berita berhasil dihapus (Mode Offline)!");
      setIsDeleteModalOpen(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Buka Modal Detail
  const handleOpenDetailModal = (item: BeritaItem) => {
    setSelectedBerita(item);
    setIsDetailModalOpen(true);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* 1. Header Banner */}
      <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-slate-900 rounded-2xl p-6 text-white shadow-md relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-44 h-44 bg-white/10 rounded-full blur-2xl pointer-events-none" />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm text-xs font-medium text-blue-100 mb-2">
              <Newspaper size={14} /> Berita & Informasi Resmi
            </div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
              Pusat Informasi & Berita Kartu Kuning (AK-1)
            </h1>
            <p className="text-xs sm:text-sm text-blue-100 mt-1 max-w-2xl">
              Publikasi resmi seputar pencatatan kartu kuning, jadwal layanan keliling kecamatan, syarat dokumen, dan bursa kerja Disnakertrans Konawe Selatan.
            </p>
          </div>

          <button
            onClick={handleOpenAddModal}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-blue-900 hover:bg-blue-50 font-semibold text-xs shadow-sm transition-all cursor-pointer self-start sm:self-auto shrink-0"
          >
            <Plus size={16} strokeWidth={2.2} />
            <span>Tambah Berita</span>
          </button>
        </div>
      </div>

      {/* 2. Grid Daftar Berita */}
      <div className="flex items-center justify-between text-xs text-gray-500 font-medium px-1">
        <span>Menampilkan {listBerita.length} dari {totalCount} berita</span>
        <button
          onClick={() => fetchBerita(page, cariValue)}
          className="text-blue-600 hover:text-blue-700 flex items-center gap-1 cursor-pointer font-semibold"
        >
          <RotateCcw size={12} className={isLoading ? "animate-spin" : ""} />
          <span>Muat Ulang</span>
        </button>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="bg-white rounded-2xl border border-gray-200 p-4 space-y-3 animate-pulse">
              <div className="h-44 bg-gray-200 rounded-xl" />
              <div className="h-4 bg-gray-200 rounded w-3/4" />
              <div className="h-3 bg-gray-200 rounded w-full" />
              <div className="h-3 bg-gray-200 rounded w-1/2" />
            </div>
          ))}
        </div>
      ) : listBerita.length === 0 ? (
        <div className="bg-white rounded-2xl border border-dashed border-gray-300 p-12 text-center space-y-3">
          <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
            <Newspaper size={24} />
          </div>
          <h3 className="text-sm font-semibold text-gray-800">Belum Ada Berita Ditemukan</h3>
          <p className="text-xs text-gray-400 max-w-sm mx-auto">
            Belum ada berita yang dipublikasikan atau sesuai kata kunci pencarian Anda.
          </p>
          <button
            onClick={handleOpenAddModal}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 transition-colors cursor-pointer"
          >
            <Plus size={14} /> Tambah Berita Pertama
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {listBerita.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-gray-200/90 shadow-xs hover:shadow-md transition-all overflow-hidden flex flex-col group"
            >
              {/* Thumbnail Foto Berita */}
              <div className="relative h-48 overflow-hidden bg-gray-100 cursor-pointer" onClick={() => handleOpenDetailModal(item)}>
                <img
                  src={getImageUrl(item)}
                  alt={item.judul}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      "https://images.unsplash.com/photo-1450133064473-71024230f91b?w=800&auto=format&fit=crop&q=80";
                  }}
                />
                <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md text-white text-[10px] font-semibold px-2 py-0.5 rounded-full">
                  {item.sumber || "Disnakertrans Konsel"}
                </div>
              </div>

              {/* Konten Card */}
              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-[11px] text-gray-400">
                    <Calendar size={12} />
                    <span>{formatDate(item.createAt)}</span>
                  </div>

                  <h3
                    onClick={() => handleOpenDetailModal(item)}
                    className="text-sm font-bold text-gray-900 line-clamp-2 hover:text-blue-600 transition-colors cursor-pointer leading-snug"
                    title={item.judul}
                  >
                    {item.judul}
                  </h3>

                  <p className="text-xs text-gray-500 line-clamp-3 leading-relaxed">
                    {item.deskripsi}
                  </p>
                </div>

                {/* Footer Action Card */}
                <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                  <button
                    onClick={() => handleOpenDetailModal(item)}
                    className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1 cursor-pointer"
                  >
                    <Eye size={13} />
                    <span>Baca Detail</span>
                  </button>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleOpenEditModal(item)}
                      title="Edit Berita"
                      className="p-1.5 rounded-lg text-amber-600 hover:bg-amber-50 transition-colors cursor-pointer"
                    >
                      <Edit3 size={14} />
                    </button>
                    <button
                      onClick={() => handleOpenDeleteModal(item)}
                      title="Hapus Berita"
                      className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 3. Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-4">
          <button
            onClick={() => {
              const p = Math.max(1, page - 1);
              setPage(p);
              fetchBerita(p, cariValue);
            }}
            disabled={page === 1}
            className="p-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <ChevronLeft size={16} />
          </button>
          <span className="text-xs font-medium text-gray-600 px-3">
            Halaman {page} dari {totalPages}
          </span>
          <button
            onClick={() => {
              const p = Math.min(totalPages, page + 1);
              setPage(p);
              fetchBerita(p, cariValue);
            }}
            disabled={page === totalPages}
            className="p-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 1: Tambah Berita Baru                                               */}
      {/* ========================================================================= */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/50 backdrop-blur-[2px] overflow-y-auto">
          <div className="bg-white rounded-2xl w-full max-w-2xl shadow-xl border border-gray-100 overflow-hidden my-auto max-h-[90vh] flex flex-col min-w-0">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gradient-to-r from-blue-700 to-indigo-800 text-white shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center">
                  <Plus size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-bold">Tambah Berita Baru</h3>
                  <p className="text-[11px] text-blue-200">Entri data dan publikasi seputar kartu kuning AK-1</p>
                </div>
              </div>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="w-7 h-7 rounded-lg flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {/* Modal Form Body */}
            <form onSubmit={handleCreateBerita} className="p-6 space-y-4 overflow-y-auto overflow-x-hidden flex-1 text-xs min-w-0">
              {/* 1. Judul Berita */}
              <div>
                <label className="block text-gray-700 font-semibold mb-1">
                  Judul Berita <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Jadwal Pelayanan Kartu Kuning Keliling ke Kecamatan Moramo"
                  value={formJudul}
                  onChange={(e) => setFormJudul(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 text-gray-800"
                />
              </div>

              {/* 2. Sumber Berita */}
              <div>
                <label className="block text-gray-700 font-semibold mb-1">
                  Sumber Berita <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Disnakertrans Konawe Selatan / Humas Pemkab"
                  value={formSumber}
                  onChange={(e) => setFormSumber(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 text-gray-800"
                />
              </div>

              {/* 3. Deskripsi Berita */}
              <div>
                <label className="block text-gray-700 font-semibold mb-1">
                  Deskripsi Berita (Ringkasan) <span className="text-red-500">*</span>
                </label>
                <textarea
                  required
                  rows={2}
                  placeholder="Ringkasan singkat berita yang akan muncul pada kartu halaman utama..."
                  value={formDeskripsi}
                  onChange={(e) => setFormDeskripsi(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 text-gray-800"
                />
              </div>

              {/* 4. Isi Berita (Pakai Editor Quill) */}
              <div>
                <label className="block text-gray-700 font-semibold mb-1">
                  Isi Berita Lengkap (Editor Quill) <span className="text-red-500">*</span>
                </label>
                <QuillEditor
                  value={formIsi}
                  onChange={setFormIsi}
                  placeholder="Ketik isi lengkap berita di sini... Anda bisa mengatur teks tebal, miring, poin, dan judul."
                />
              </div>

              {/* 5. Foto (Lampiran Depan Berita) */}
              <div>
                <label className="block text-gray-700 font-semibold mb-1">
                  Foto Lampiran Depan Berita
                </label>

                {formFilePreview ? (
                  <div className="relative rounded-xl overflow-hidden border border-gray-200 bg-gray-50 p-2 flex items-center gap-3">
                    <img
                      src={formFilePreview}
                      alt="Preview"
                      className="w-20 h-16 object-cover rounded-lg shrink-0 border"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-gray-800 truncate">
                        {formFile?.name || "Foto terpilih"}
                      </p>
                      <p className="text-[10px] text-gray-400">Siap diunggah ke server</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setFormFile(null);
                        setFormFilePreview("");
                      }}
                      className="p-1 rounded-lg text-red-500 hover:bg-red-50 transition-colors"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ) : (
                  <label className="flex flex-col items-center justify-center p-4 border-2 border-dashed border-gray-300 hover:border-blue-500 rounded-xl bg-gray-50 hover:bg-blue-50/30 transition-all cursor-pointer">
                    <Upload size={20} className="text-gray-400 mb-1" />
                    <span className="text-xs font-semibold text-gray-700">Pilih atau Drag Foto Sampul</span>
                    <span className="text-[10px] text-gray-400">Format: JPG, PNG, WEBP (Maks 5 MB)</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>
                )}
              </div>

              {/* Footer Tombol Modal */}
              <div className="pt-3 border-t border-gray-100 flex items-center justify-end gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-gray-600 hover:bg-gray-100 font-medium transition-colors cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                >
                  {isSubmitting && <Loader2 size={14} className="animate-spin" />}
                  <span>Simpan Berita</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 2: Edit Berita                                                      */}
      {/* ========================================================================= */}
      {isEditModalOpen && selectedBerita && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-[2px] overflow-y-auto">
          <div className="bg-white rounded-2xl w-full max-w-2xl shadow-xl border border-gray-100 overflow-hidden my-8 max-h-[90vh] flex flex-col">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gradient-to-r from-amber-600 to-orange-700 text-white shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center">
                  <Edit3 size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-bold">Edit Berita</h3>
                  <p className="text-[11px] text-amber-100">Perbarui informasi dan dokumen berita</p>
                </div>
              </div>
              <button
                onClick={() => setIsEditModalOpen(false)}
                className="w-7 h-7 rounded-lg flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {/* Modal Form Body */}
            <form onSubmit={handleUpdateBerita} className="p-6 space-y-4 overflow-y-auto flex-1 text-xs">
              {/* 1. Judul Berita */}
              <div>
                <label className="block text-gray-700 font-semibold mb-1">
                  Judul Berita <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formJudul}
                  onChange={(e) => setFormJudul(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 text-gray-800"
                />
              </div>

              {/* 2. Sumber Berita */}
              <div>
                <label className="block text-gray-700 font-semibold mb-1">
                  Sumber Berita <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formSumber}
                  onChange={(e) => setFormSumber(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 text-gray-800"
                />
              </div>

              {/* 3. Deskripsi Berita */}
              <div>
                <label className="block text-gray-700 font-semibold mb-1">
                  Deskripsi Berita (Ringkasan) <span className="text-red-500">*</span>
                </label>
                <textarea
                  required
                  rows={2}
                  value={formDeskripsi}
                  onChange={(e) => setFormDeskripsi(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 text-gray-800"
                />
              </div>

              {/* 4. Isi Berita (Pakai Editor Quill) */}
              <div>
                <label className="block text-gray-700 font-semibold mb-1">
                  Isi Berita Lengkap (Editor Quill) <span className="text-red-500">*</span>
                </label>
                <QuillEditor
                  value={formIsi}
                  onChange={setFormIsi}
                />
              </div>

              {/* 5. Foto (Lampiran Depan Berita) */}
              <div>
                <label className="block text-gray-700 font-semibold mb-1">
                  Foto Lampiran Depan Berita
                </label>

                {formFilePreview ? (
                  <div className="relative rounded-xl overflow-hidden border border-gray-200 bg-gray-50 p-2 flex items-center gap-3">
                    <img
                      src={formFilePreview}
                      alt="Preview"
                      className="w-20 h-16 object-cover rounded-lg shrink-0 border"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-gray-800 truncate">
                        {formFile?.name || selectedBerita.file || "Foto Berita"}
                      </p>
                      <label className="text-[11px] text-blue-600 hover:text-blue-700 cursor-pointer font-semibold underline block mt-0.5">
                        Ganti Foto Baru
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleFileChange}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>
                ) : (
                  <label className="flex flex-col items-center justify-center p-4 border-2 border-dashed border-gray-300 hover:border-blue-500 rounded-xl bg-gray-50 hover:bg-blue-50/30 transition-all cursor-pointer">
                    <Upload size={20} className="text-gray-400 mb-1" />
                    <span className="text-xs font-semibold text-gray-700">Pilih Foto Baru</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>
                )}
              </div>

              {/* Footer Tombol Modal */}
              <div className="pt-3 border-t border-gray-100 flex items-center justify-end gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-gray-600 hover:bg-gray-100 font-medium transition-colors cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-semibold transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                >
                  {isSubmitting && <Loader2 size={14} className="animate-spin" />}
                  <span>Perbarui Berita</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 3: Konfirmasi Hapus Berita                                          */}
      {/* ========================================================================= */}
      {isDeleteModalOpen && selectedBerita && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-[2px]">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-xl border border-gray-100 p-6 space-y-4">
            <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto">
              <Trash2 size={22} />
            </div>

            <div className="text-center space-y-1">
              <h3 className="text-base font-bold text-gray-900">Hapus Berita Ini?</h3>
              <p className="text-xs text-gray-500">
                Anda yakin ingin menghapus berita <strong className="text-gray-800">"{selectedBerita.judul}"</strong>? Tindakan ini tidak dapat dibatalkan.
              </p>
            </div>

            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setIsDeleteModalOpen(false)}
                className="px-4 py-2 text-xs font-semibold rounded-xl text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={isSubmitting}
                onClick={handleDeleteBerita}
                className="px-4 py-2 text-xs font-semibold rounded-xl bg-red-600 hover:bg-red-700 text-white transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
              >
                {isSubmitting && <Loader2 size={14} className="animate-spin" />}
                <span>Ya, Hapus</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 4: Detail / Baca Berita Lengkap                                     */}
      {/* ========================================================================= */}
      {isDetailModalOpen && selectedBerita && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/60 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white rounded-2xl w-full max-w-2xl lg:max-w-3xl shadow-2xl border border-gray-100 overflow-hidden my-auto max-h-[90vh] flex flex-col min-w-0">
            {/* Header Modal Detail */}
            <div className="px-5 py-3.5 border-b border-gray-100 flex items-center justify-between bg-gray-50/90 shrink-0">
              <div className="flex items-center gap-2 text-xs text-gray-500 min-w-0">
                <span className="font-semibold text-blue-700 bg-blue-100/80 px-2.5 py-0.5 rounded-full truncate">
                  {selectedBerita.sumber || "Disnakertrans Konsel"}
                </span>
                <span>•</span>
                <span className="shrink-0">{formatDate(selectedBerita.createAt)}</span>
              </div>
              <button
                onClick={() => setIsDetailModalOpen(false)}
                className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-400 hover:text-gray-700 hover:bg-gray-200/60 transition-colors cursor-pointer shrink-0 ml-2"
              >
                <X size={16} />
              </button>
            </div>

            {/* Konten Berita Lengkap */}
            <div className="p-5 sm:p-6 space-y-4 overflow-y-auto overflow-x-hidden flex-1 min-w-0">
              {/* Foto Cover Besar */}
              <div className="rounded-xl overflow-hidden max-h-72 w-full bg-gray-100 shadow-xs border border-gray-200 shrink-0">
                <img
                  src={getImageUrl(selectedBerita)}
                  alt={selectedBerita.judul}
                  className="w-full h-full max-h-72 object-cover max-w-full"
                />
              </div>

              {/* Judul */}
              <h2 className="text-lg sm:text-xl font-bold text-gray-900 leading-snug break-words">
                {selectedBerita.judul}
              </h2>

              {/* Deskripsi Singkat */}
              <div className="p-3 bg-blue-50/80 border-l-4 border-blue-600 rounded-r-xl text-xs text-blue-950 font-medium leading-relaxed break-words">
                {selectedBerita.deskripsi}
              </div>

              {/* Isi Berita (Formatted HTML dari Editor Quill) */}
              <div
                className="text-xs sm:text-sm text-gray-800 leading-relaxed space-y-3 prose prose-sm max-w-full break-words overflow-x-auto [&_img]:max-w-full [&_img]:h-auto [&_img]:rounded-xl [&_table]:max-w-full [&_table]:w-full [&_table]:overflow-x-auto [&_pre]:max-w-full [&_pre]:overflow-x-auto [&_pre]:whitespace-pre-wrap [&_a]:text-blue-600 [&_a]:underline [&_a]:break-all pt-2"
                dangerouslySetInnerHTML={{ __html: selectedBerita.isi }}
              />
            </div>

            {/* Footer Modal Detail */}
            <div className="p-4 border-t border-gray-100 bg-gray-50 flex items-center justify-between text-xs shrink-0">
              <div className="text-[11px] text-gray-400 font-mono truncate mr-2">
                ID Berita: {selectedBerita.id}
              </div>
              <button
                onClick={() => setIsDetailModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-gray-800 hover:bg-gray-900 text-white font-medium transition-colors cursor-pointer shrink-0"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
