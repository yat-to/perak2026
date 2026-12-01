"use client";
import React, { useState } from "react";
import {
  FileSpreadsheet,
  Download,
  Printer,
  Search,
  Filter,
  Calendar,
  Building2,
  Users
} from "lucide-react";
import { initialPelamarData, kecamatanKonaweSelatan } from "@/data/ak1Data";

export default function LaporanPelamarPage() {
  const [data] = useState(initialPelamarData);
  const [search, setSearch] = useState("");
  const [filterTahun, setFilterTahun] = useState("2026");
  const [filterBulan, setFilterBulan] = useState("Semua");
  const [filterKecamatan, setFilterKecamatan] = useState("Semua");
  const [filterStatus, setFilterStatus] = useState("Semua");

  const bulanOptions = [
    { value: "Semua", label: "Semua Bulan" },
    { value: "01", label: "Januari" },
    { value: "02", label: "Februari" },
    { value: "03", label: "Maret" },
    { value: "04", label: "April" },
    { value: "05", label: "Mei" },
    { value: "06", label: "Juni" },
    { value: "07", label: "Juli" },
    { value: "08", label: "Agustus" },
    { value: "09", label: "September" },
    { value: "10", label: "Oktober" },
    { value: "11", label: "November" },
    { value: "12", label: "Desember" }
  ];

  const filteredData = data.filter((item) => {
    const matchesSearch =
      item.namaLengkap.toLowerCase().includes(search.toLowerCase()) ||
      item.alamat.toLowerCase().includes(search.toLowerCase()) ||
      item.noHp.includes(search) ||
      item.email.toLowerCase().includes(search.toLowerCase());

    const tgl = item.tglDaftar || "2026-01-01";
    const [itemTahun, itemBulan] = tgl.split("-");

    const matchesTahun = filterTahun === "Semua" || itemTahun === filterTahun;
    const matchesBulan = filterBulan === "Semua" || itemBulan === filterBulan;
    const matchesKec = filterKecamatan === "Semua" || item.kecamatan === filterKecamatan;
    const matchesStatus = filterStatus === "Semua" || item.status === filterStatus;

    return matchesSearch && matchesTahun && matchesBulan && matchesKec && matchesStatus;
  });

  const handlePrint = () => {
    window.print();
  };

  const handleExportCSV = () => {
    const headers = [
      "No",
      "Nama Lengkap",
      "Tempat Lahir",
      "Tanggal Lahir",
      "Jenis Kelamin",
      "Alamat",
      "Kecamatan",
      "Nomor Telepon",
      "Email",
      "Status AK-1"
    ];

    const rows = filteredData.map((d, index) => [
      index + 1,
      `"${d.namaLengkap}"`,
      `"${d.tempatLahir}"`,
      d.tanggalLahir,
      d.jenisKelamin,
      `"${d.alamat}"`,
      d.kecamatan,
      `'${d.noHp}`,
      d.email,
      d.status
    ]);

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `laporan_pencari_kerja_konsel_${filterTahun}_${filterBulan}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-5 rounded-2xl border border-gray-100 shadow-xs">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full mb-1">
            <FileSpreadsheet size={13} className="text-blue-600" /> Modul Laporan Eksekutif
          </div>
          <h1 className="text-xl font-bold text-gray-900 tracking-tight">
            Laporan Data Pelamar & Pencari Kerja (AK-1)
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Daftar laporan rekapitulasi data diri, kontak, dan alamat domisili pencari kerja terdaftar di Kabupaten Konawe Selatan.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold shadow-xs transition-colors cursor-pointer"
          >
            <Download size={14} /> Export CSV / Excel
          </button>
          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold shadow-xs transition-colors cursor-pointer"
          >
            <Printer size={14} /> Cetak Laporan
          </button>
        </div>
      </div>

      {/* Filter Panel (Tahun & Bulan) */}
      <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-xs space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold text-gray-700">
          <Filter size={15} className="text-blue-600" />
          Filter Data Laporan:
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3">
          {/* Filter Tahun */}
          <div>
            <label className="block text-[11px] font-semibold text-gray-600 mb-1">Filter Tahun:</label>
            <select
              value={filterTahun}
              onChange={(e) => setFilterTahun(e.target.value)}
              className="w-full text-xs border border-gray-200 rounded-xl px-3 py-2 bg-white text-gray-800 focus:outline-none focus:border-blue-500"
            >
              <option value="Semua">Semua Tahun</option>
              <option value="2026">Tahun 2026</option>
              <option value="2025">Tahun 2025</option>
              <option value="2024">Tahun 2024</option>
            </select>
          </div>

          {/* Filter Bulan */}
          <div>
            <label className="block text-[11px] font-semibold text-gray-600 mb-1">Filter Bulan:</label>
            <select
              value={filterBulan}
              onChange={(e) => setFilterBulan(e.target.value)}
              className="w-full text-xs border border-gray-200 rounded-xl px-3 py-2 bg-white text-gray-800 focus:outline-none focus:border-blue-500"
            >
              {bulanOptions.map((b) => (
                <option key={b.value} value={b.value}>
                  {b.label}
                </option>
              ))}
            </select>
          </div>

          {/* Filter Kecamatan */}
          <div>
            <label className="block text-[11px] font-semibold text-gray-600 mb-1">Filter Kecamatan:</label>
            <select
              value={filterKecamatan}
              onChange={(e) => setFilterKecamatan(e.target.value)}
              className="w-full text-xs border border-gray-200 rounded-xl px-3 py-2 bg-white text-gray-800 focus:outline-none focus:border-blue-500"
            >
              <option value="Semua">Semua Kecamatan</option>
              {kecamatanKonaweSelatan.map((kec) => (
                <option key={kec} value={kec}>
                  Kec. {kec}
                </option>
              ))}
            </select>
          </div>

          {/* Filter Status */}
          <div>
            <label className="block text-[11px] font-semibold text-gray-600 mb-1">Filter Status AK-1:</label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full text-xs border border-gray-200 rounded-xl px-3 py-2 bg-white text-gray-800 focus:outline-none focus:border-blue-500"
            >
              <option value="Semua">Semua Status</option>
              <option value="Kartu Dicetak">Kartu Dicetak / Sah</option>
              <option value="Siap TTE">Siap TTE</option>
              <option value="Menunggu Verifikasi">Menunggu Verifikasi</option>
              <option value="Ditolak">Ditolak</option>
            </select>
          </div>

          {/* Search text */}
          <div>
            <label className="block text-[11px] font-semibold text-gray-600 mb-1">Cari Nama/Kontak:</label>
            <div className="relative">
              <input
                type="text"
                placeholder="Ketik kata kunci..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full text-xs border border-gray-200 rounded-xl px-3 py-2 pr-7 text-gray-800 focus:outline-none focus:border-blue-500"
              />
              <Search size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Tabel Laporan Sesuai Permintaan User */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-xs overflow-hidden">
        <div className="p-4 border-b border-gray-100 bg-gray-50/70 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-gray-800">
              Total Data Laporan: <strong className="text-blue-700">{filteredData.length} Orang</strong>
            </span>
            <span className="text-xs text-gray-400">•</span>
            <span className="text-xs text-gray-500">
              Periode: {filterBulan === "Semua" ? "Sepanjang Tahun" : bulanOptions.find(b => b.value === filterBulan)?.label} {filterTahun}
            </span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-gray-100/80 text-gray-700 font-bold uppercase tracking-wider text-[11px] border-b border-gray-200">
                <th className="py-3 px-3.5 text-center w-12">No</th>
                <th className="py-3 px-4">Nama Lengkap</th>
                <th className="py-3 px-4">Tempat, Tanggal Lahir</th>
                <th className="py-3 px-3 text-center">Jenis Kelamin</th>
                <th className="py-3 px-4">Alamat Domisili</th>
                <th className="py-3 px-4">Nomor Telepon</th>
                <th className="py-3 px-4">Email</th>
                <th className="py-3 px-3 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredData.map((pelamar, idx) => (
                <tr key={pelamar.id} className="hover:bg-blue-50/30 transition-colors">
                  <td className="py-3 px-3.5 text-center text-gray-400 font-medium">
                    {idx + 1}
                  </td>
                  <td className="py-3 px-4 font-bold text-gray-900">
                    {pelamar.namaLengkap}
                    <span className="block text-[10px] text-gray-400 font-mono font-normal">
                      NIK: {pelamar.nik}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-gray-700">
                    {pelamar.tempatLahir}, {pelamar.tanggalLahir}
                  </td>
                  <td className="py-3 px-3 text-center">
                    <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold ${
                      pelamar.jenisKelamin === "Laki-laki" ? "bg-blue-50 text-blue-700" : "bg-pink-50 text-pink-700"
                    }`}>
                      {pelamar.jenisKelamin}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-gray-600 max-w-xs">
                    <p className="font-medium text-gray-800">Kec. {pelamar.kecamatan}</p>
                    <p className="text-[11px] text-gray-500 truncate">{pelamar.alamat}</p>
                  </td>
                  <td className="py-3 px-4 font-mono text-gray-800">
                    {pelamar.noHp}
                  </td>
                  <td className="py-3 px-4 text-blue-600">
                    {pelamar.email}
                  </td>
                  <td className="py-3 px-3 text-center">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      pelamar.status === "Kartu Dicetak"
                        ? "bg-emerald-100 text-emerald-800"
                        : pelamar.status === "Ditolak"
                        ? "bg-rose-100 text-rose-800"
                        : "bg-amber-100 text-amber-800"
                    }`}>
                      {pelamar.status}
                    </span>
                  </td>
                </tr>
              ))}
              {filteredData.length === 0 && (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-gray-400">
                    Tidak ada data pelamar yang sesuai dengan kriteria filter tahun dan bulan yang dipilih.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

