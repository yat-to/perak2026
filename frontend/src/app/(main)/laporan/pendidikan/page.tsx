"use client";
import React, { useState } from "react";
import {
  GraduationCap,
  Download,
  Printer,
  Search,
  Filter,
  School,
  Building2
} from "lucide-react";
import { initialPelamarData, kecamatanKonaweSelatan } from "@/data/ak1Data";

export default function LaporanPendidikanPage() {
  const [data] = useState(initialPelamarData);
  const [search, setSearch] = useState("");
  const [filterPendidikan, setFilterPendidikan] = useState("Semua");
  const [filterKecamatan, setFilterKecamatan] = useState("Semua");

  const filteredData = data.filter((item) => {
    const matchesSearch =
      item.nik.includes(search) ||
      item.namaLengkap.toLowerCase().includes(search.toLowerCase()) ||
      item.alamat.toLowerCase().includes(search.toLowerCase()) ||
      item.noHp.includes(search) ||
      item.jurusanTerakhir.toLowerCase().includes(search.toLowerCase());

    const matchesEdu =
      filterPendidikan === "Semua" || item.pendidikanTerakhir === filterPendidikan;
    const matchesKec =
      filterKecamatan === "Semua" || item.kecamatan === filterKecamatan;

    return matchesSearch && matchesEdu && matchesKec;
  });

  const handlePrint = () => {
    window.print();
  };

  const handleExportCSV = () => {
    const headers = [
      "No",
      "NIK",
      "Nama Lengkap",
      "Tempat, Tanggal Lahir",
      "Alamat Domisili",
      "Nomor Telepon",
      "Pendidikan Terakhir",
      "Jurusan / Institusi"
    ];

    const rows = filteredData.map((d, index) => [
      index + 1,
      `'${d.nik}`,
      `"${d.namaLengkap}"`,
      `"${d.tempatLahir}, ${d.tanggalLahir}"`,
      `"${d.alamat}, Kec. ${d.kecamatan}"`,
      `'${d.noHp}`,
      d.pendidikanTerakhir,
      `"${d.jurusanTerakhir}"`
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `laporan_data_pendidikan_konsel.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-5 rounded-2xl border border-gray-100 shadow-xs">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-full mb-1">
            <GraduationCap size={14} className="text-indigo-600" /> Analisis Ketenagakerjaan
          </div>
          <h1 className="text-xl font-bold text-gray-900 tracking-tight">
            Laporan Data Pendidikan Pencari Kerja
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Laporan spesifik jenjang pendidikan terakhir, jurusan akademik, dan profil kualifikasi pelamar kartu kuning di Kabupaten Konawe Selatan.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold shadow-xs transition-colors cursor-pointer"
          >
            <Download size={14} /> Export CSV
          </button>
          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold shadow-xs transition-colors cursor-pointer"
          >
            <Printer size={14} /> Cetak Laporan
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-xs flex flex-col md:flex-row items-center gap-3">
        <div className="relative w-full md:flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Cari NIK, Nama Lengkap, Alamat, No. Telpon, atau Jurusan..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs border border-gray-200 rounded-xl focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <select
            value={filterPendidikan}
            onChange={(e) => setFilterPendidikan(e.target.value)}
            className="text-xs border border-gray-200 rounded-xl px-3 py-2 text-gray-700 bg-white focus:outline-none"
          >
            <option value="Semua">Semua Jenjang Pendidikan</option>
            <option value="SD">SD / Sederajat</option>
            <option value="SMP">SMP / MTs</option>
            <option value="SMA/SMK">SMA / SMK / MA</option>
            <option value="D3">Diploma (D3)</option>
            <option value="S1">Sarjana (S1 / D4)</option>
            <option value="S2">Magister (S2)</option>
          </select>

          <select
            value={filterKecamatan}
            onChange={(e) => setFilterKecamatan(e.target.value)}
            className="text-xs border border-gray-200 rounded-xl px-3 py-2 text-gray-700 bg-white focus:outline-none"
          >
            <option value="Semua">Semua Kecamatan</option>
            {kecamatanKonaweSelatan.map((kec) => (
              <option key={kec} value={kec}>
                Kec. {kec}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Tabel Sesuai Permintaan User: NIK, Nama Lengkap, TTL, Alamat, No. Telpon, Pendidikan Terakhir */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-xs overflow-hidden">
        <div className="p-4 border-b border-gray-100 bg-gray-50/70 flex items-center justify-between">
          <span className="text-xs font-bold text-gray-800">
            Ditemukan: <strong className="text-indigo-700">{filteredData.length} Data Pendidikan Pelamar</strong>
          </span>
          <span className="text-xs text-gray-500">
            Sumber: Sistem Informasi Kartu Kuning (AK-1) Disnakertrans Konawe Selatan
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-gray-100/80 text-gray-700 font-bold uppercase tracking-wider text-[11px] border-b border-gray-200">
                <th className="py-3 px-3 text-center w-12">No</th>
                <th className="py-3 px-4">NIK (KTP)</th>
                <th className="py-3 px-4">Nama Lengkap</th>
                <th className="py-3 px-4">Tempat, Tanggal Lahir</th>
                <th className="py-3 px-4">Alamat Domisili</th>
                <th className="py-3 px-4">No. Telpon</th>
                <th className="py-3 px-4">Pendidikan Terakhir</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredData.map((pelamar, idx) => (
                <tr key={pelamar.id} className="hover:bg-indigo-50/30 transition-colors">
                  <td className="py-3.5 px-3 text-center text-gray-400 font-medium">
                    {idx + 1}
                  </td>
                  <td className="py-3.5 px-4 font-mono font-bold text-gray-900">
                    {pelamar.nik}
                  </td>
                  <td className="py-3.5 px-4 font-bold text-indigo-900">
                    {pelamar.namaLengkap}
                    <span className="block text-[10px] text-gray-500 font-normal">
                      {pelamar.jenisKelamin}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-gray-700">
                    {pelamar.tempatLahir}, {pelamar.tanggalLahir}
                  </td>
                  <td className="py-3.5 px-4 text-gray-600 max-w-xs">
                    <p className="font-semibold text-gray-800">Kec. {pelamar.kecamatan}</p>
                    <p className="text-[11px] text-gray-500 truncate">{pelamar.alamat}</p>
                  </td>
                  <td className="py-3.5 px-4 font-mono text-gray-800">
                    {pelamar.noHp}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="inline-block px-2.5 py-0.5 rounded-full font-bold bg-indigo-50 text-indigo-700 text-xs">
                      {pelamar.pendidikanTerakhir}
                    </span>
                    <p className="text-[11px] text-gray-600 font-medium mt-0.5">
                      {pelamar.jurusanTerakhir}
                    </p>
                    {pelamar.riwayatPendidikan[0] && (
                      <p className="text-[10px] text-gray-400">
                        {pelamar.riwayatPendidikan[0].namaInstitusi} (Lulus {pelamar.riwayatPendidikan[0].tahunLulus})
                      </p>
                    )}
                  </td>
                </tr>
              ))}
              {filteredData.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-gray-400">
                    Tidak ada data pendidikan pelamar yang cocok.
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

