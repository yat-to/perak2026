"use client";
import React, { useState } from "react";
import {
  Users,
  Plus,
  Search,
  Eye,
  GraduationCap,
  Globe2,
  Briefcase,
  Award,
  UploadCloud,
  FileText,
  X,
  CheckCircle,
  AlertCircle,
  Clock,
  Filter,
  LayoutGrid,
  List,
  Phone,
  Mail,
  MapPin,
  Calendar,
  FileCheck2
} from "lucide-react";
import { initialPelamarData, kecamatanKonaweSelatan } from "@/data/ak1Data";
import {
  Pelamar,
  RiwayatPendidikan,
  RiwayatBahasa,
  RiwayatKerja,
  RiwayatJabatan,
  LampiranDokumen
} from "@/types";

export default function DataPelamarPage() {
  const [pelamarList, setPelamarList] = useState<Pelamar[]>(initialPelamarData);
  const [search, setSearch] = useState("");
  const [filterKecamatan, setFilterKecamatan] = useState("Semua");
  const [filterStatus, setFilterStatus] = useState("Semua");
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid"); // Default GRID VIEW

  // State modal kelola persyaratan
  const [selectedPelamar, setSelectedPelamar] = useState<Pelamar | null>(null);
  const [activeTab, setActiveTab] = useState<
    "identitas" | "pendidikan" | "bahasa" | "kerja" | "jabatan" | "lampiran"
  >("identitas");

  // State modal tambah pelamar baru
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newPelamarForm, setNewPelamarForm] = useState<Partial<Pelamar>>({
    nik: "",
    namaLengkap: "",
    tempatLahir: "Andoolo",
    tanggalLahir: "2000-01-01",
    jenisKelamin: "Laki-laki",
    agama: "Islam",
    statusPernikahan: "Belum Kawin",
    alamat: "",
    kecamatan: "Ranomeeto",
    kelurahan: "",
    noHp: "",
    email: "",
    pendidikanTerakhir: "SMA/SMK",
    jurusanTerakhir: "",
    fotoUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=300&auto=format&fit=crop&q=80"
  });

  // Filter list
  const filteredData = pelamarList.filter((item) => {
    const matchesSearch =
      item.namaLengkap.toLowerCase().includes(search.toLowerCase()) ||
      item.nik.includes(search) ||
      item.noPendaftaran.toLowerCase().includes(search.toLowerCase());
    const matchesKec =
      filterKecamatan === "Semua" || item.kecamatan === filterKecamatan;
    const matchesStatus =
      filterStatus === "Semua" || item.status === filterStatus;
    return matchesSearch && matchesKec && matchesStatus;
  });

  // Handler tambah Pelamar baru
  const handleCreatePelamar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPelamarForm.nik || !newPelamarForm.namaLengkap) {
      alert("Harap lengkapi NIK dan Nama Lengkap!");
      return;
    }
    const newId = `PLM-2026-${String(pelamarList.length + 1).padStart(3, "0")}`;
    const newReg = `REG-KNS-2026-${String(pelamarList.length + 100).padStart(4, "0")}`;

    const created: Pelamar = {
      ...(newPelamarForm as Pelamar),
      id: newId,
      noPendaftaran: newReg,
      status: "Menunggu Verifikasi",
      tglDaftar: new Date().toISOString().split("T")[0],
      riwayatPendidikan: [
        {
          id: `EDU-${Date.now()}`,
          tingkat: newPelamarForm.pendidikanTerakhir || "SMA/SMK",
          namaInstitusi: "Institusi Pelamar",
          jurusan: newPelamarForm.jurusanTerakhir || "-",
          tahunMasuk: "2018",
          tahunLulus: "2021",
          nilaiIpk: "3.50"
        }
      ],
      riwayatBahasa: [
        {
          id: `BHS-${Date.now()}`,
          bahasa: "Bahasa Indonesia",
          tingkatKemampuan: "Fasih"
        }
      ],
      riwayatKerja: [],
      riwayatJabatan: [
        {
          id: `JBT-${Date.now()}`,
          namaJabatan: "Pencari Kerja Umum",
          keterampilan: ["Komunikasi", "Komputer Dasar"],
          minatSektor: "Semua Sektor",
          targetPenempatan: "Dalam Negeri (Konawe Selatan)"
        }
      ],
      lampiran: [
        {
          id: `LMP-${Date.now()}-1`,
          jenis: "KTP",
          namaFile: `ktp_${newPelamarForm.nik}.pdf`,
          ukuran: "1.1 MB",
          status: "Menunggu",
          tglUpload: new Date().toISOString().split("T")[0]
        },
        {
          id: `LMP-${Date.now()}-2`,
          jenis: "Pas Foto 3x4",
          namaFile: `foto_${newPelamarForm.nik}.jpg`,
          ukuran: "420 KB",
          status: "Menunggu",
          tglUpload: new Date().toISOString().split("T")[0]
        }
      ]
    };

    setPelamarList([created, ...pelamarList]);
    setIsAddModalOpen(false);
    setSelectedPelamar(created);
    alert("Data pemohon berhasil didaftarkan! Silakan lengkapi persyaratan pada tab yang tersedia.");
  };

  // Helper status badge
  const renderStatusBadge = (status: string) => {
    switch (status) {
      case "Kartu Dicetak":
      case "Selesai TTE":
        return (
          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 flex items-center gap-1 w-fit shadow-xs">
            <CheckCircle size={12} /> {status}
          </span>
        );
      case "Siap TTE":
      case "Diverifikasi":
        return (
          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-purple-100 text-purple-800 flex items-center gap-1 w-fit shadow-xs">
            <Clock size={12} /> {status}
          </span>
        );
      case "Menunggu Verifikasi":
        return (
          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800 flex items-center gap-1 w-fit shadow-xs">
            <Clock size={12} /> {status}
          </span>
        );
      case "Ditolak":
      case "Perlu Perbaikan":
        return (
          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-rose-100 text-rose-800 flex items-center gap-1 w-fit shadow-xs">
            <AlertCircle size={12} /> {status}
          </span>
        );
      default:
        return (
          <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-gray-100 text-gray-700 w-fit">
            {status}
          </span>
        );
    }
  };

  // Sub-items adders for current selected applicant
  const handleAddPendidikan = () => {
    if (!selectedPelamar) return;
    const inst = prompt("Nama Sekolah / Universitas:");
    if (!inst) return;
    const jur = prompt("Jurusan / Program Studi:") || "Umum";
    const tkt = prompt("Tingkat (SD, SMP, SMA/SMK, D3, S1, S2):", "S1") || "S1";
    const thnLulus = prompt("Tahun Lulus:", "2024") || "2024";

    const newItem: RiwayatPendidikan = {
      id: `EDU-${Date.now()}`,
      tingkat: tkt,
      namaInstitusi: inst,
      jurusan: jur,
      tahunMasuk: "2020",
      tahunLulus: thnLulus,
      nilaiIpk: "3.50"
    };

    const updated = {
      ...selectedPelamar,
      riwayatPendidikan: [...selectedPelamar.riwayatPendidikan, newItem]
    };
    setSelectedPelamar(updated);
    setPelamarList(pelamarList.map((p) => (p.id === updated.id ? updated : p)));
  };

  const handleAddBahasa = () => {
    if (!selectedPelamar) return;
    const bhs = prompt("Nama Bahasa Asing (misal: Bahasa Inggris, Mandarin, Jepang):");
    if (!bhs) return;
    const newItem: RiwayatBahasa = {
      id: `BHS-${Date.now()}`,
      bahasa: bhs,
      tingkatKemampuan: "Aktif",
      sertifikasi: "Sertifikat Pelatihan"
    };
    const updated = {
      ...selectedPelamar,
      riwayatBahasa: [...selectedPelamar.riwayatBahasa, newItem]
    };
    setSelectedPelamar(updated);
    setPelamarList(pelamarList.map((p) => (p.id === updated.id ? updated : p)));
  };

  const handleAddKerja = () => {
    if (!selectedPelamar) return;
    const corp = prompt("Nama Perusahaan / Tempat Bekerja:");
    if (!corp) return;
    const jbt = prompt("Jabatan / Posisi:") || "Staff";
    const newItem: RiwayatKerja = {
      id: `KRJ-${Date.now()}`,
      namaPerusahaan: corp,
      jabatan: jbt,
      tahunMulai: "2022",
      tahunSelesai: "2024",
      deskripsiTugas: "Melaksanakan tugas operasional sesuai SOP perusahaan."
    };
    const updated = {
      ...selectedPelamar,
      riwayatKerja: [...selectedPelamar.riwayatKerja, newItem]
    };
    setSelectedPelamar(updated);
    setPelamarList(pelamarList.map((p) => (p.id === updated.id ? updated : p)));
  };

  const handleAddJabatan = () => {
    if (!selectedPelamar) return;
    const jbt = prompt("Minat Jabatan Pekerjaan yang diinginkan:");
    if (!jbt) return;
    const newItem: RiwayatJabatan = {
      id: `JBT-${Date.now()}`,
      namaJabatan: jbt,
      keterampilan: ["Komputer", "Komunikasi", "Manajemen Waktu"],
      minatSektor: "Industri & Pertambangan Konawe Selatan",
      targetPenempatan: "Dalam Negeri (Konawe Selatan)"
    };
    const updated = {
      ...selectedPelamar,
      riwayatJabatan: [...selectedPelamar.riwayatJabatan, newItem]
    };
    setSelectedPelamar(updated);
    setPelamarList(pelamarList.map((p) => (p.id === updated.id ? updated : p)));
  };

  const handleUploadLampiran = () => {
    if (!selectedPelamar) return;
    const jenisInput = prompt(
      "Pilih Jenis Lampiran (KTP / Ijazah Terakhir / Transkrip Nilai / Pas Foto 3x4 / Sertifikat Kompetensi):",
      "Sertifikat Kompetensi"
    );
    if (!jenisInput) return;
    const fileName = prompt("Nama Berkas File (PDF / JPG):", "sertifikat_pelatihan_konsel.pdf");
    if (!fileName) return;

    const newItem: LampiranDokumen = {
      id: `LMP-${Date.now()}`,
      jenis: jenisInput as any,
      namaFile: fileName,
      ukuran: "1.4 MB",
      status: "Valid",
      tglUpload: new Date().toISOString().split("T")[0]
    };

    const updated = {
      ...selectedPelamar,
      lampiran: [...selectedPelamar.lampiran, newItem]
    };
    setSelectedPelamar(updated);
    setPelamarList(pelamarList.map((p) => (p.id === updated.id ? updated : p)));
    alert("Lampiran berkas persyaratan berhasil diunggah!");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-5 rounded-2xl border border-gray-100 shadow-xs">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full mb-1">
            <Users size={13} /> Modul Pelayanan AK-1 (Masyarakat)
          </div>
          <h1 className="text-xl font-bold text-gray-900 tracking-tight">
            Data Pelamar & Persyaratan Kartu Kuning
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Entri dan kelola data pelamar, riwayat pendidikan formal, bahasa asing, pengalaman kerja, minat jabatan, dan upload berkas lampiran.
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold shadow-xs transition-colors cursor-pointer self-start sm:self-auto"
        >
          <Plus size={16} /> Entri Pendaftar Baru
        </button>
      </div>

      {/* Filter and Search Bar with Grid/Table Switcher */}
      <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-xs flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="relative w-full md:flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Cari berdasarkan NIK, Nama Lengkap, atau No. Pendaftaran..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs border border-gray-200 rounded-xl focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <Filter size={15} className="text-gray-400 shrink-0" />
          <select
            value={filterKecamatan}
            onChange={(e) => setFilterKecamatan(e.target.value)}
            className="text-xs border border-gray-200 rounded-xl px-3 py-2 text-gray-700 bg-white focus:outline-none"
          >
            <option value="Semua">Semua Kecamatan ({kecamatanKonaweSelatan.length})</option>
            {kecamatanKonaweSelatan.map((kec) => (
              <option key={kec} value={kec}>
                Kec. {kec}
              </option>
            ))}
          </select>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="text-xs border border-gray-200 rounded-xl px-3 py-2 text-gray-700 bg-white focus:outline-none"
          >
            <option value="Semua">Semua Status</option>
            <option value="Menunggu Verifikasi">Menunggu Verifikasi</option>
            <option value="Siap TTE">Siap TTE</option>
            <option value="Kartu Dicetak">Kartu Dicetak</option>
            <option value="Ditolak">Ditolak / Revisi</option>
          </select>

          {/* Toggle View Mode */}
          <div className="flex items-center bg-gray-100 p-1 rounded-xl border border-gray-200 ml-1">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                viewMode === "grid"
                  ? "bg-white text-blue-700 shadow-xs"
                  : "text-gray-500 hover:text-gray-800"
              }`}
              title="Tampilan Grid Card"
            >
              <LayoutGrid size={15} />
            </button>
            <button
              onClick={() => setViewMode("table")}
              className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                viewMode === "table"
                  ? "bg-white text-blue-700 shadow-xs"
                  : "text-gray-500 hover:text-gray-800"
              }`}
              title="Tampilan Tabel"
            >
              <List size={15} />
            </button>
          </div>
        </div>
      </div>

      {/* 1. TAMPILAN GRID CARD (DEFAULT) */}
      {viewMode === "grid" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredData.map((pelamar) => (
            <div
              key={pelamar.id}
              className="bg-white rounded-2xl border border-gray-200 shadow-xs hover:shadow-md transition-all p-5 flex flex-col justify-between group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-28 h-28 bg-gradient-to-bl from-blue-500/10 to-transparent pointer-events-none rounded-bl-full" />

              <div>
                {/* Header Card: Foto, Nama, Status */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={pelamar.fotoUrl}
                      alt={pelamar.namaLengkap}
                      className="w-13 h-14 rounded-xl object-cover border-2 border-gray-200 shadow-xs shrink-0"
                    />
                    <div>
                      <h3 className="font-bold text-sm text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-1">
                        {pelamar.namaLengkap}
                      </h3>
                      <p className="text-[11px] font-mono text-gray-500 font-medium">
                        NIK: {pelamar.nik}
                      </p>
                      <span className="text-[10px] font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md inline-block mt-0.5">
                        {pelamar.noPendaftaran}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mb-3">
                  {renderStatusBadge(pelamar.status)}
                </div>

                {/* Info Rincian */}
                <div className="space-y-2 bg-gray-50/80 p-3 rounded-xl border border-gray-100 text-xs text-gray-700 mb-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-gray-400">Pendidikan:</span>
                    <span className="font-bold text-blue-900 text-right truncate max-w-[170px]">
                      {pelamar.pendidikanTerakhir} - {pelamar.jurusanTerakhir}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-gray-400">Domisili:</span>
                    <span className="font-semibold text-gray-800 flex items-center gap-1">
                      <MapPin size={12} className="text-blue-600" /> Kec. {pelamar.kecamatan}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-gray-400">Kontak HP:</span>
                    <span className="font-mono text-gray-700 flex items-center gap-1">
                      <Phone size={11} className="text-gray-400" /> {pelamar.noHp}
                    </span>
                  </div>
                </div>

                {/* Counter Persyaratan */}
                <div className="grid grid-cols-4 gap-1.5 text-center mb-4">
                  <div className="p-1.5 rounded-lg bg-blue-50/60 border border-blue-100" title="Pendidikan Formal">
                    <span className="block text-[10px] text-gray-400 font-medium">Edu</span>
                    <span className="font-bold text-xs text-blue-800">
                      🎓 {pelamar.riwayatPendidikan.length}
                    </span>
                  </div>
                  <div className="p-1.5 rounded-lg bg-emerald-50/60 border border-emerald-100" title="Bahasa Asing">
                    <span className="block text-[10px] text-gray-400 font-medium">Bhs</span>
                    <span className="font-bold text-xs text-emerald-800">
                      🌐 {pelamar.riwayatBahasa.length}
                    </span>
                  </div>
                  <div className="p-1.5 rounded-lg bg-amber-50/60 border border-amber-100" title="Pengalaman Kerja">
                    <span className="block text-[10px] text-gray-400 font-medium">Kerja</span>
                    <span className="font-bold text-xs text-amber-800">
                      💼 {pelamar.riwayatKerja.length}
                    </span>
                  </div>
                  <div className="p-1.5 rounded-lg bg-purple-50/60 border border-purple-100" title="Lampiran Berkas">
                    <span className="block text-[10px] text-gray-400 font-medium">Berkas</span>
                    <span className="font-bold text-xs text-purple-800">
                      📎 {pelamar.lampiran.length}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-2 border-t border-gray-100">
                <button
                  onClick={() => {
                    setSelectedPelamar(pelamar);
                    setActiveTab("identitas");
                  }}
                  className="w-full flex items-center justify-center gap-1.5 py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold transition-colors cursor-pointer shadow-xs"
                >
                  <Eye size={14} /> Kelola Persyaratan AK-1
                </button>
              </div>
            </div>
          ))}

          {filteredData.length === 0 && (
            <div className="col-span-full bg-white rounded-2xl p-12 text-center border border-gray-200">
              <Users size={40} className="mx-auto text-gray-400 mb-3" />
              <h4 className="text-sm font-bold text-gray-800">Tidak ada pelamar ditemukan</h4>
              <p className="text-xs text-gray-500 mt-1">
                Silakan ubah filter kecamatan atau kata kunci pencarian Anda.
              </p>
            </div>
          )}
        </div>
      )}

      {/* 2. TAMPILAN TABEL (OPSIONAL / VIEW TOGGLE) */}
      {viewMode === "table" && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-gray-50/80 text-gray-600 font-semibold uppercase tracking-wider text-[11px] border-b border-gray-200">
                  <th className="py-3 px-4">Foto & Pelamar</th>
                  <th className="py-3 px-4">NIK & No. Registrasi</th>
                  <th className="py-3 px-4">Kecamatan / Alamat</th>
                  <th className="py-3 px-4">Pendidikan Terakhir</th>
                  <th className="py-3 px-4">Kelengkapan Syarat</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-center">Aksi / Kelola</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredData.map((pelamar) => (
                  <tr key={pelamar.id} className="hover:bg-blue-50/30 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={pelamar.fotoUrl}
                          alt={pelamar.namaLengkap}
                          className="w-10 h-10 rounded-full object-cover border border-gray-200 shadow-xs"
                        />
                        <div>
                          <p className="font-bold text-gray-900 text-xs">{pelamar.namaLengkap}</p>
                          <p className="text-[11px] text-gray-500">
                            {pelamar.jenisKelamin} • {pelamar.noHp}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="font-mono font-medium text-gray-800">{pelamar.nik}</span>
                      <p className="text-[10px] text-blue-600 font-semibold">{pelamar.noPendaftaran}</p>
                    </td>
                    <td className="py-3 px-4">
                      <p className="font-semibold text-gray-800">Kec. {pelamar.kecamatan}</p>
                      <p className="text-[11px] text-gray-500 truncate max-w-[180px]">{pelamar.alamat}</p>
                    </td>
                    <td className="py-3 px-4">
                      <span className="inline-block px-2 py-0.5 rounded font-bold bg-blue-50 text-blue-700 text-[10px]">
                        {pelamar.pendidikanTerakhir}
                      </span>
                      <p className="text-[11px] text-gray-600 truncate max-w-[150px] mt-0.5">
                        {pelamar.jurusanTerakhir}
                      </p>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1.5 text-[10px]">
                        <span className="px-1.5 py-0.5 bg-gray-100 rounded text-gray-700" title="Pendidikan">
                          🎓 {pelamar.riwayatPendidikan.length}
                        </span>
                        <span className="px-1.5 py-0.5 bg-gray-100 rounded text-gray-700" title="Bahasa">
                          🌐 {pelamar.riwayatBahasa.length}
                        </span>
                        <span className="px-1.5 py-0.5 bg-gray-100 rounded text-gray-700" title="Kerja">
                          💼 {pelamar.riwayatKerja.length}
                        </span>
                        <span className="px-1.5 py-0.5 bg-gray-100 rounded text-gray-700" title="Lampiran">
                          📎 {pelamar.lampiran.length}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-4">{renderStatusBadge(pelamar.status)}</td>
                    <td className="py-3 px-4 text-center">
                      <button
                        onClick={() => {
                          setSelectedPelamar(pelamar);
                          setActiveTab("identitas");
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white rounded-lg font-semibold text-xs transition-colors cursor-pointer"
                      >
                        <Eye size={13} /> Kelola Persyaratan
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* MODAL KELOLA PERSYARATAN KARTU KUNING */}
      {selectedPelamar && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            {/* Modal Header */}
            <div className="p-4 bg-gradient-to-r from-blue-700 to-indigo-800 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={selectedPelamar.fotoUrl}
                  alt={selectedPelamar.namaLengkap}
                  className="w-12 h-12 rounded-xl object-cover border-2 border-white/50"
                />
                <div>
                  <h3 className="font-bold text-base">{selectedPelamar.namaLengkap}</h3>
                  <p className="text-xs text-blue-100">
                    NIK: {selectedPelamar.nik} • {selectedPelamar.noPendaftaran} • Kec. {selectedPelamar.kecamatan}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-white/20 text-white">
                  {selectedPelamar.status}
                </span>
                <button
                  onClick={() => setSelectedPelamar(null)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Sub-menu Tabs */}
            <div className="flex border-b border-gray-200 bg-gray-50/80 px-4 overflow-x-auto gap-1">
              {[
                { id: "identitas", label: "Identitas", icon: Users },
                { id: "pendidikan", label: "Riwayat Pendidikan", icon: GraduationCap, count: selectedPelamar.riwayatPendidikan.length },
                { id: "bahasa", label: "Riwayat Bahasa Asing", icon: Globe2, count: selectedPelamar.riwayatBahasa.length },
                { id: "kerja", label: "Pengalaman Kerja", icon: Briefcase, count: selectedPelamar.riwayatKerja.length },
                { id: "jabatan", label: "Riwayat Jabatan & Skill", icon: Award, count: selectedPelamar.riwayatJabatan.length },
                { id: "lampiran", label: "Upload Lampiran", icon: UploadCloud, count: selectedPelamar.lampiran.length },
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center gap-2 py-3 px-3.5 text-xs font-semibold border-b-2 whitespace-nowrap transition-colors cursor-pointer ${
                      isActive
                        ? "border-blue-600 text-blue-700 bg-white"
                        : "border-transparent text-gray-500 hover:text-gray-800"
                    }`}
                  >
                    <Icon size={14} />
                    <span>{tab.label}</span>
                    {tab.count !== undefined && (
                      <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                        isActive ? "bg-blue-100 text-blue-700 font-bold" : "bg-gray-200 text-gray-600"
                      }`}>
                        {tab.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Modal Body / Tab Content */}
            <div className="p-5 flex-1 overflow-y-auto space-y-4">
              {/* TAB 1: IDENTITAS */}
              {activeTab === "identitas" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-100">
                    <span className="text-gray-400 block text-[10px] uppercase font-bold">Nomor Induk Kependudukan (NIK)</span>
                    <span className="text-gray-800 font-mono font-bold text-sm">{selectedPelamar.nik}</span>
                  </div>
                  <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-100">
                    <span className="text-gray-400 block text-[10px] uppercase font-bold">Nama Lengkap Sesuai KTP</span>
                    <span className="text-gray-800 font-bold text-sm">{selectedPelamar.namaLengkap}</span>
                  </div>
                  <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-100">
                    <span className="text-gray-400 block text-[10px] uppercase font-bold">Tempat, Tanggal Lahir</span>
                    <span className="text-gray-800 font-medium">
                      {selectedPelamar.tempatLahir}, {selectedPelamar.tanggalLahir}
                    </span>
                  </div>
                  <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-100">
                    <span className="text-gray-400 block text-[10px] uppercase font-bold">Jenis Kelamin & Status</span>
                    <span className="text-gray-800 font-medium">
                      {selectedPelamar.jenisKelamin} • {selectedPelamar.statusPernikahan}
                    </span>
                  </div>
                  <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-100 sm:col-span-2">
                    <span className="text-gray-400 block text-[10px] uppercase font-bold">Alamat Domisili KTP</span>
                    <span className="text-gray-800 font-medium">
                      {selectedPelamar.alamat}, Kel. {selectedPelamar.kelurahan || "-"}, Kec. {selectedPelamar.kecamatan}, Kab. Konawe Selatan
                    </span>
                  </div>
                  <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-100">
                    <span className="text-gray-400 block text-[10px] uppercase font-bold">Kontak Telepon / WhatsApp</span>
                    <span className="text-gray-800 font-semibold">{selectedPelamar.noHp}</span>
                  </div>
                  <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-100">
                    <span className="text-gray-400 block text-[10px] uppercase font-bold">Alamat Email</span>
                    <span className="text-gray-800 font-medium">{selectedPelamar.email}</span>
                  </div>
                </div>
              )}

              {/* TAB 2: RIWAYAT PENDIDIKAN FORMAL */}
              {activeTab === "pendidikan" && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-gray-100">
                    <div>
                      <h4 className="font-bold text-gray-800 text-xs">Daftar Riwayat Pendidikan Formal</h4>
                      <p className="text-[11px] text-gray-500">Mulai dari pendidikan dasar hingga pendidikan tinggi terakhir</p>
                    </div>
                    <button
                      onClick={handleAddPendidikan}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold cursor-pointer"
                    >
                      <Plus size={14} /> Tambah Pendidikan
                    </button>
                  </div>

                  <div className="divide-y divide-gray-100 border border-gray-200 rounded-xl overflow-hidden">
                    {selectedPelamar.riwayatPendidikan.map((edu, idx) => (
                      <div key={edu.id} className="p-3.5 bg-white flex items-start justify-between hover:bg-gray-50 transition-colors">
                        <div className="flex gap-3">
                          <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs shrink-0">
                            {idx + 1}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-gray-900 text-xs">{edu.namaInstitusi}</span>
                              <span className="px-2 py-0.2 bg-blue-50 text-blue-700 rounded text-[10px] font-bold">
                                {edu.tingkat}
                              </span>
                            </div>
                            <p className="text-xs text-gray-600 mt-0.5">Jurusan: <strong>{edu.jurusan}</strong></p>
                            <p className="text-[11px] text-gray-400">
                              Tahun {edu.tahunMasuk} - {edu.tahunLulus} • IPK/Nilai: <strong className="text-gray-700">{edu.nilaiIpk}</strong>
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                    {selectedPelamar.riwayatPendidikan.length === 0 && (
                      <div className="p-6 text-center text-gray-400 text-xs">Belum ada data riwayat pendidikan.</div>
                    )}
                  </div>
                </div>
              )}

              {/* TAB 3: RIWAYAT BAHASA ASING */}
              {activeTab === "bahasa" && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-gray-100">
                    <div>
                      <h4 className="font-bold text-gray-800 text-xs">Kemampuan Penguasaan Bahasa</h4>
                      <p className="text-[11px] text-gray-500">Bahasa asing yang dikuasai untuk pertimbangan perusahaan pencari tenaga kerja</p>
                    </div>
                    <button
                      onClick={handleAddBahasa}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold cursor-pointer"
                    >
                      <Plus size={14} /> Tambah Bahasa
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedPelamar.riwayatBahasa.map((bhs) => (
                      <div key={bhs.id} className="p-3.5 bg-gray-50 rounded-xl border border-gray-200 flex items-center justify-between">
                        <div>
                          <p className="font-bold text-gray-800 text-xs">{bhs.bahasa}</p>
                          <p className="text-[11px] text-gray-500 mt-0.5">
                            Kemampuan: <strong className="text-blue-600">{bhs.tingkatKemampuan}</strong>
                          </p>
                          {bhs.sertifikasi && (
                            <p className="text-[10px] text-emerald-600 mt-0.5">Sertifikat: {bhs.sertifikasi}</p>
                          )}
                        </div>
                        <span className="w-8 h-8 rounded-full bg-white border border-gray-200 text-blue-600 flex items-center justify-center font-bold text-xs">
                          🌐
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 4: RIWAYAT PENGALAMAN KERJA */}
              {activeTab === "kerja" && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-gray-100">
                    <div>
                      <h4 className="font-bold text-gray-800 text-xs">Riwayat Pengalaman Kerja Sebelumnya</h4>
                      <p className="text-[11px] text-gray-500">Data rekam jejak pekerjaan yang pernah dijalani</p>
                    </div>
                    <button
                      onClick={handleAddKerja}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold cursor-pointer"
                    >
                      <Plus size={14} /> Tambah Pengalaman Kerja
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {selectedPelamar.riwayatKerja.map((krj) => (
                      <div key={krj.id} className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                        <div className="flex items-center justify-between">
                          <h5 className="font-bold text-gray-800 text-xs">{krj.jabatan}</h5>
                          <span className="text-[11px] font-semibold text-gray-500 bg-white px-2 py-0.5 rounded border border-gray-200">
                            {krj.tahunMulai} - {krj.tahunSelesai}
                          </span>
                        </div>
                        <p className="text-xs font-medium text-blue-700 mt-0.5">{krj.namaPerusahaan}</p>
                        <p className="text-[11px] text-gray-600 mt-2 leading-relaxed bg-white p-2.5 rounded-lg border border-gray-100">
                          {krj.deskripsiTugas}
                        </p>
                      </div>
                    ))}
                    {selectedPelamar.riwayatKerja.length === 0 && (
                      <div className="p-6 text-center text-gray-400 text-xs bg-gray-50 rounded-xl border border-dashed border-gray-200">
                        Belum ada riwayat pengalaman kerja (Fresh Graduate).
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* TAB 5: RIWAYAT JABATAN & KETERAMPILAN */}
              {activeTab === "jabatan" && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-gray-100">
                    <div>
                      <h4 className="font-bold text-gray-800 text-xs">Minat Jabatan & Keterampilan Khusus</h4>
                      <p className="text-[11px] text-gray-500">Posisi yang diminati untuk dasar penempatan AK-1</p>
                    </div>
                    <button
                      onClick={handleAddJabatan}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold cursor-pointer"
                    >
                      <Plus size={14} /> Tambah Minat Jabatan
                    </button>
                  </div>

                  <div className="space-y-3">
                    {selectedPelamar.riwayatJabatan.map((jbt) => (
                      <div key={jbt.id} className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                        <div className="flex items-center justify-between">
                          <h5 className="font-bold text-gray-900 text-xs">{jbt.namaJabatan}</h5>
                          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">
                            {jbt.targetPenempatan}
                          </span>
                        </div>
                        <p className="text-[11px] text-gray-500 mt-1">Sektor: <strong>{jbt.minatSektor}</strong></p>
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {jbt.keterampilan.map((skill, sIdx) => (
                            <span key={sIdx} className="px-2 py-0.5 bg-blue-100 text-blue-800 text-[10px] font-semibold rounded-md">
                              ✓ {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 6: UPLOAD LAMPIRAN */}
              {activeTab === "lampiran" && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-gray-100">
                    <div>
                      <h4 className="font-bold text-gray-800 text-xs">Dokumen Persyaratan Kartu Kuning (AK-1)</h4>
                      <p className="text-[11px] text-gray-500">KTP, Ijazah Terakhir, Pas Foto 3x4, dan Sertifikat Keahlian</p>
                    </div>
                    <button
                      onClick={handleUploadLampiran}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold cursor-pointer"
                    >
                      <UploadCloud size={14} /> Unggah Berkas Baru
                    </button>
                  </div>

                  <div className="divide-y divide-gray-100 border border-gray-200 rounded-xl overflow-hidden">
                    {selectedPelamar.lampiran.map((lmp) => (
                      <div key={lmp.id} className="p-3.5 bg-white flex items-center justify-between hover:bg-gray-50 transition-colors">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                            <FileText size={18} />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-gray-900 text-xs">{lmp.jenis}</span>
                              <span className={`text-[10px] px-1.5 py-0.2 rounded font-bold ${
                                lmp.status === "Valid" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
                              }`}>
                                {lmp.status}
                              </span>
                            </div>
                            <p className="text-[11px] text-gray-500 font-mono">{lmp.namaFile} • {lmp.ukuran} • {lmp.tglUpload}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => alert(`Membuka berkas pratinjau: ${lmp.namaFile}`)}
                            className="px-2.5 py-1 text-[11px] font-semibold text-blue-600 hover:bg-blue-50 rounded border border-blue-200 cursor-pointer"
                          >
                            Lihat File
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
              <span className="text-[11px] text-gray-500">
                Data disimpan otomatis dalam sistem SI-AK1 Kab. Konawe Selatan
              </span>
              <button
                onClick={() => setSelectedPelamar(null)}
                className="px-4 py-2 bg-gray-800 text-white text-xs font-semibold rounded-xl hover:bg-gray-900 transition-colors cursor-pointer"
              >
                Tutup Jendela
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL FORM TAMBAH PELAMAR BARU */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-in fade-in zoom-in-95 duration-150">
            <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-blue-600 text-white">
              <h3 className="font-bold text-sm">Formulir Pendaftaran AK-1 Baru</h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="text-white/80 hover:text-white cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreatePelamar} className="p-5 space-y-3.5 text-xs">
              <div>
                <label className="block text-gray-700 font-semibold mb-1">Nomor Induk Kependudukan (NIK 16 Digit) *</label>
                <input
                  type="text"
                  required
                  maxLength={16}
                  placeholder="Contoh: 740501xxxxxxxxxx"
                  value={newPelamarForm.nik}
                  onChange={(e) => setNewPelamarForm({ ...newPelamarForm, nik: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-1">Nama Lengkap (Sesuai KTP) *</label>
                <input
                  type="text"
                  required
                  placeholder="Masukkan nama lengkap"
                  value={newPelamarForm.namaLengkap}
                  onChange={(e) => setNewPelamarForm({ ...newPelamarForm, namaLengkap: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Tempat Lahir</label>
                  <input
                    type="text"
                    value={newPelamarForm.tempatLahir}
                    onChange={(e) => setNewPelamarForm({ ...newPelamarForm, tempatLahir: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Tanggal Lahir</label>
                  <input
                    type="date"
                    value={newPelamarForm.tanggalLahir}
                    onChange={(e) => setNewPelamarForm({ ...newPelamarForm, tanggalLahir: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Jenis Kelamin</label>
                  <select
                    value={newPelamarForm.jenisKelamin}
                    onChange={(e) => setNewPelamarForm({ ...newPelamarForm, jenisKelamin: e.target.value as any })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-blue-500"
                  >
                    <option value="Laki-laki">Laki-laki</option>
                    <option value="Perempuan">Perempuan</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Kecamatan Domisili (Konsel)</label>
                  <select
                    value={newPelamarForm.kecamatan}
                    onChange={(e) => setNewPelamarForm({ ...newPelamarForm, kecamatan: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-blue-500"
                  >
                    {kecamatanKonaweSelatan.map((kec) => (
                      <option key={kec} value={kec}>Kec. {kec}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-1">Alamat Lengkap</label>
                <input
                  type="text"
                  placeholder="Nama jalan / RT / RW / Desa"
                  value={newPelamarForm.alamat}
                  onChange={(e) => setNewPelamarForm({ ...newPelamarForm, alamat: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">No. Handphone / WhatsApp</label>
                  <input
                    type="text"
                    placeholder="08xxxxxxxxxx"
                    value={newPelamarForm.noHp}
                    onChange={(e) => setNewPelamarForm({ ...newPelamarForm, noHp: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Pendidikan Terakhir</label>
                  <select
                    value={newPelamarForm.pendidikanTerakhir}
                    onChange={(e) => setNewPelamarForm({ ...newPelamarForm, pendidikanTerakhir: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-blue-500"
                  >
                    <option value="SD">SD / Sederajat</option>
                    <option value="SMP">SMP / MTs</option>
                    <option value="SMA/SMK">SMA / SMK / MA</option>
                    <option value="D3">Diploma (D3)</option>
                    <option value="S1">Sarjana (S1)</option>
                    <option value="S2">Magister (S2)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-1">Jurusan / Program Studi</label>
                <input
                  type="text"
                  placeholder="Contoh: Teknik Informatika / Akuntansi / IPA"
                  value={newPelamarForm.jurusanTerakhir}
                  onChange={(e) => setNewPelamarForm({ ...newPelamarForm, jurusanTerakhir: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="pt-3 border-t border-gray-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 border border-gray-300 rounded-xl text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold cursor-pointer"
                >
                  Simpan & Daftarkan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
