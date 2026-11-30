"use client";
import React, { useState } from "react";
import {
  CheckCircle,
  XCircle,
  FileCheck,
  Search,
  ShieldCheck,
  FileText,
  Clock,
  LayoutGrid,
  List,
  MapPin,
  Calendar,
  AlertCircle,
  X,
  MessageSquare
} from "lucide-react";
import { initialPelamarData } from "@/data/ak1Data";
import { Pelamar } from "@/types";

export default function VerifikasiUsulanPage() {
  const [pelamarList, setPelamarList] = useState<Pelamar[]>(initialPelamarData);
  const [search, setSearch] = useState("");
  const [selectedPelamar, setSelectedPelamar] = useState<Pelamar | null>(null);
  const [catatan, setCatatan] = useState("");
  const [filterKategori, setFilterKategori] = useState<"Semua" | "Perlu Periksa" | "Selesai">("Perlu Periksa");
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid"); // Default GRID VIEW

  const filteredData = pelamarList.filter((item) => {
    const matchesSearch =
      item.namaLengkap.toLowerCase().includes(search.toLowerCase()) ||
      item.nik.includes(search) ||
      item.noPendaftaran.toLowerCase().includes(search.toLowerCase());

    if (!matchesSearch) return false;

    if (filterKategori === "Perlu Periksa") {
      return item.status === "Menunggu Verifikasi" || item.status === "Draft";
    }
    if (filterKategori === "Selesai") {
      return (
        item.status === "Siap TTE" ||
        item.status === "Kartu Dicetak" ||
        item.status === "Ditolak"
      );
    }
    return true;
  });

  const handleOpenModal = (pelamar: Pelamar) => {
    setSelectedPelamar(pelamar);
    setCatatan(pelamar.catatanVerifikasi || "");
  };

  const handleApprove = () => {
    if (!selectedPelamar) return;
    const updated: Pelamar = {
      ...selectedPelamar,
      status: "Siap TTE",
      catatanVerifikasi: catatan || "Berkas telah diperiksa dan disetujui oleh Verifikator. Siap untuk proses TTE Kepala Dinas.",
      tglVerifikasi: new Date().toISOString().split("T")[0],
      verifikatorNama: "Hasbullah, S.Sos (Verifikator Disnakertrans)"
    };

    setPelamarList(pelamarList.map((p) => (p.id === updated.id ? updated : p)));
    setSelectedPelamar(null);
    alert(`Usulan ${updated.namaLengkap} BERHASIL DISETUJUI dan diteruskan ke Penandatanganan TTE.`);
  };

  const handleReject = () => {
    if (!selectedPelamar) return;
    if (!catatan.trim()) {
      alert("Harap isi catatan alasan penolakan atau perbaikan berkas terlebih dahulu!");
      return;
    }

    const updated: Pelamar = {
      ...selectedPelamar,
      status: "Ditolak",
      catatanVerifikasi: catatan,
      tglVerifikasi: new Date().toISOString().split("T")[0],
      verifikatorNama: "Hasbullah, S.Sos (Verifikator Disnakertrans)"
    };

    setPelamarList(pelamarList.map((p) => (p.id === updated.id ? updated : p)));
    setSelectedPelamar(null);
    alert(`Usulan ${updated.namaLengkap} telah DITOLAK / Diminta Revisi dengan catatan yang diberikan.`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-5 rounded-2xl border border-gray-100 shadow-xs">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full mb-1">
            <ShieldCheck size={14} className="text-amber-600" /> Khusus Akun Verifikator
          </div>
          <h1 className="text-xl font-bold text-gray-900 tracking-tight">
            Verifikasi Usulan Pembuatan Kartu Kuning (AK-1)
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Pemeriksaan keabsahan dokumen kependudukan, ijazah legalisir, dan persyaratan pencari kerja sebelum TTE Kepala Dinas.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setFilterKategori("Perlu Periksa")}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
              filterKategori === "Perlu Periksa"
                ? "bg-amber-600 text-white shadow-xs"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Antrean Periksa (
            {pelamarList.filter((p) => p.status === "Menunggu Verifikasi" || p.status === "Draft").length}
            )
          </button>
          <button
            onClick={() => setFilterKategori("Selesai")}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
              filterKategori === "Selesai"
                ? "bg-blue-600 text-white shadow-xs"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Riwayat Verifikasi
          </button>
          <button
            onClick={() => setFilterKategori("Semua")}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
              filterKategori === "Semua"
                ? "bg-gray-800 text-white shadow-xs"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Semua Data
          </button>
        </div>
      </div>

      {/* Search Input with View Mode Toggle */}
      <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Cari pelamar berdasarkan NIK, Nama Lengkap, atau No. Pendaftaran..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs border border-gray-200 rounded-xl focus:outline-none focus:border-amber-500"
          />
        </div>

        {/* Toggle Grid vs Table */}
        <div className="flex items-center bg-gray-100 p-1 rounded-xl border border-gray-200 self-end sm:self-auto">
          <button
            onClick={() => setViewMode("grid")}
            className={`p-1.5 rounded-lg transition-all cursor-pointer ${
              viewMode === "grid"
                ? "bg-white text-amber-700 shadow-xs"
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
                ? "bg-white text-amber-700 shadow-xs"
                : "text-gray-500 hover:text-gray-800"
            }`}
            title="Tampilan Tabel"
          >
            <List size={15} />
          </button>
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
              <div className="absolute top-0 right-0 w-28 h-28 bg-gradient-to-bl from-amber-500/10 to-transparent pointer-events-none rounded-bl-full" />

              <div>
                {/* Header Card */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={pelamar.fotoUrl}
                      alt={pelamar.namaLengkap}
                      className="w-13 h-14 rounded-xl object-cover border-2 border-gray-200 shadow-xs shrink-0"
                    />
                    <div>
                      <h3 className="font-bold text-sm text-gray-900 group-hover:text-amber-700 transition-colors line-clamp-1">
                        {pelamar.namaLengkap}
                      </h3>
                      <p className="text-[11px] font-mono text-gray-500 font-medium">
                        NIK: {pelamar.nik}
                      </p>
                      <span className="text-[10px] font-mono font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md inline-block mt-0.5">
                        {pelamar.noPendaftaran}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Status Badge */}
                <div className="mb-3">
                  {pelamar.status === "Menunggu Verifikasi" ? (
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800 flex items-center gap-1 w-fit shadow-xs">
                      <Clock size={12} /> Menunggu Periksa
                    </span>
                  ) : pelamar.status === "Siap TTE" ? (
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-purple-100 text-purple-800 flex items-center gap-1 w-fit shadow-xs">
                      <CheckCircle size={12} /> Siap TTE Kadis
                    </span>
                  ) : pelamar.status === "Kartu Dicetak" ? (
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 flex items-center gap-1 w-fit shadow-xs">
                      <CheckCircle size={12} /> Terbit & Cetak
                    </span>
                  ) : (
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-rose-100 text-rose-800 flex items-center gap-1 w-fit shadow-xs">
                      <XCircle size={12} /> Ditolak / Revisi
                    </span>
                  )}
                </div>

                {/* Informasi Detail */}
                <div className="space-y-2 bg-gray-50/80 p-3 rounded-xl border border-gray-100 text-xs text-gray-700 mb-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-gray-400">Pendidikan:</span>
                    <span className="font-bold text-gray-800 text-right truncate max-w-[170px]">
                      {pelamar.pendidikanTerakhir} - {pelamar.jurusanTerakhir}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-gray-400">Domisili:</span>
                    <span className="font-semibold text-gray-800 flex items-center gap-1">
                      <MapPin size={12} className="text-amber-600" /> Kec. {pelamar.kecamatan}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-gray-400">Tgl Daftar:</span>
                    <span className="font-medium text-gray-700 flex items-center gap-1">
                      <Calendar size={11} className="text-gray-400" /> {pelamar.tglDaftar}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-gray-400">Dokumen:</span>
                    <span className="px-2 py-0.5 bg-blue-50 text-blue-700 rounded-md font-bold text-[10px]">
                      📎 {pelamar.lampiran.length} Berkas Lampiran
                    </span>
                  </div>
                </div>

                {/* Catatan Verifikator Box */}
                <div className="mb-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-1">
                    Catatan Verifikasi:
                  </span>
                  <div className="p-2.5 rounded-lg bg-gray-50 border border-gray-200 text-[11px] text-gray-600 italic line-clamp-2">
                    {pelamar.catatanVerifikasi || "Belum ada catatan. Klik tombol periksa untuk mengisi."}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-2 border-t border-gray-100">
                <button
                  onClick={() => handleOpenModal(pelamar)}
                  className="w-full flex items-center justify-center gap-1.5 py-2.5 px-4 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-semibold transition-colors cursor-pointer shadow-xs"
                >
                  <FileCheck size={14} /> Periksa Berkas & Verifikasi
                </button>
              </div>
            </div>
          ))}

          {filteredData.length === 0 && (
            <div className="col-span-full bg-white rounded-2xl p-12 text-center border border-gray-200">
              <FileCheck size={40} className="mx-auto text-gray-400 mb-3" />
              <h4 className="text-sm font-bold text-gray-800">Tidak ada usulan dalam antrean</h4>
              <p className="text-xs text-gray-500 mt-1">
                Semua usulan telah diproses atau tidak cocok dengan filter pencarian.
              </p>
            </div>
          )}
        </div>
      )}

      {/* 2. TAMPILAN TABEL (OPSIONAL) */}
      {viewMode === "table" && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-gray-50 text-gray-600 font-semibold uppercase tracking-wider text-[11px] border-b border-gray-200">
                  <th className="py-3.5 px-4">No. Pendaftaran & Pelamar</th>
                  <th className="py-3.5 px-4">NIK & Kecamatan</th>
                  <th className="py-3.5 px-4">Tanggal Daftar</th>
                  <th className="py-3.5 px-4">Lampiran Berkas</th>
                  <th className="py-3.5 px-4">Status Usulan</th>
                  <th className="py-3.5 px-4">Catatan Verifikator</th>
                  <th className="py-3.5 px-4 text-center">Tindakan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredData.map((pelamar) => (
                  <tr key={pelamar.id} className="hover:bg-amber-50/20 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={pelamar.fotoUrl}
                          alt={pelamar.namaLengkap}
                          className="w-10 h-10 rounded-full object-cover border border-gray-200 shadow-xs"
                        />
                        <div>
                          <p className="font-bold text-gray-900 text-xs">{pelamar.namaLengkap}</p>
                          <p className="text-[11px] font-mono text-blue-600 font-semibold">{pelamar.noPendaftaran}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <p className="font-mono font-medium text-gray-800">{pelamar.nik}</p>
                      <p className="text-[11px] text-gray-500">Kec. {pelamar.kecamatan}</p>
                    </td>
                    <td className="py-3.5 px-4 text-gray-600 font-medium">
                      {pelamar.tglDaftar}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 font-semibold text-[11px]">
                        {pelamar.lampiran.length} Dokumen
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      {pelamar.status === "Menunggu Verifikasi" ? (
                        <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 flex items-center gap-1 w-fit">
                          <Clock size={12} /> Menunggu Periksa
                        </span>
                      ) : pelamar.status === "Siap TTE" ? (
                        <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-purple-100 text-purple-800 flex items-center gap-1 w-fit">
                          <CheckCircle size={12} /> Siap TTE
                        </span>
                      ) : pelamar.status === "Kartu Dicetak" ? (
                        <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 flex items-center gap-1 w-fit">
                          <CheckCircle size={12} /> Terbit & Cetak
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-100 text-rose-800 flex items-center gap-1 w-fit">
                          <XCircle size={12} /> Ditolak
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 max-w-xs">
                      <p className="text-[11px] text-gray-600 line-clamp-2 italic">
                        {pelamar.catatanVerifikasi || "-"}
                      </p>
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <button
                        onClick={() => handleOpenModal(pelamar)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white rounded-lg font-semibold text-xs transition-colors cursor-pointer shadow-xs"
                      >
                        <FileCheck size={14} /> Periksa Berkas
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* MODAL PERIKSA BERKAS & INPUT CATATAN VERIFIKASI */}
      {selectedPelamar && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            {/* Header Modal */}
            <div className="p-4 bg-amber-600 text-white flex items-center justify-between">
              <div>
                <h3 className="font-bold text-sm">Lembar Pemeriksaan Verifikator AK-1</h3>
                <p className="text-xs text-amber-100">
                  Pemohon: {selectedPelamar.namaLengkap} ({selectedPelamar.nik})
                </p>
              </div>
              <button
                onClick={() => setSelectedPelamar(null)}
                className="text-white/80 hover:text-white cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Content Body */}
            <div className="p-5 flex-1 overflow-y-auto space-y-4 text-xs">
              {/* Ringkasan Data Pokok */}
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 grid grid-cols-2 gap-3">
                <div>
                  <span className="text-gray-400 text-[10px] uppercase font-bold block">Pendidikan Terakhir</span>
                  <span className="font-bold text-gray-800">{selectedPelamar.pendidikanTerakhir} - {selectedPelamar.jurusanTerakhir}</span>
                </div>
                <div>
                  <span className="text-gray-400 text-[10px] uppercase font-bold block">Domisili Kecamatan</span>
                  <span className="font-bold text-gray-800">Kec. {selectedPelamar.kecamatan}</span>
                </div>
                <div className="col-span-2">
                  <span className="text-gray-400 text-[10px] uppercase font-bold block">Alamat KTP</span>
                  <span className="text-gray-700">{selectedPelamar.alamat}</span>
                </div>
              </div>

              {/* Checklist Kelengkapan Dokumen */}
              <div>
                <h4 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
                  <FileText size={15} className="text-amber-600" />
                  Pemeriksaan Lampiran Dokumen Pemohon
                </h4>
                <div className="divide-y divide-gray-100 border border-gray-200 rounded-xl overflow-hidden">
                  {selectedPelamar.lampiran.map((lmp) => (
                    <div key={lmp.id} className="p-3 bg-white flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <FileText size={16} className="text-blue-500" />
                        <div>
                          <p className="font-bold text-gray-800">{lmp.jenis}</p>
                          <p className="text-[10px] text-gray-400 font-mono">{lmp.namaFile} • {lmp.ukuran}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => alert(`Pratinjau lampiran: ${lmp.namaFile}`)}
                          className="px-2.5 py-1 text-[11px] text-blue-600 hover:bg-blue-50 rounded border border-blue-200 cursor-pointer"
                        >
                          Cek Dokumen
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Input Catatan Verifikator (Wajib jika tolak, opsional jika terima) */}
              <div>
                <label className="block text-gray-700 font-bold mb-1 flex items-center gap-1.5">
                  <MessageSquare size={14} className="text-blue-600" />
                  Catatan Verifikator (Berikan catatan apabila disetujui / ditolak) *
                </label>
                <textarea
                  rows={4}
                  value={catatan}
                  onChange={(e) => setCatatan(e.target.value)}
                  placeholder="Contoh catatan: Berkas lengkap dan sesuai persyaratan AK-1, usulan disetujui. ATAU: Foto KTP buram, ijazah belum dilegalisir, mohon upload ulang..."
                  className="w-full border border-gray-300 rounded-xl p-3 text-xs focus:outline-none focus:border-amber-500 text-gray-800"
                />
                <p className="text-[10px] text-gray-400 mt-1">
                  Catatan ini akan tersimpan dalam riwayat berkas dan dapat dibaca oleh pemohon maupun Kepala Dinas saat proses TTE.
                </p>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="p-4 bg-gray-50 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-3">
              <span className="text-[11px] text-gray-500">
                Pemeriksa: <strong>Hasbullah, S.Sos (Verifikator)</strong>
              </span>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={handleReject}
                  className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-semibold cursor-pointer shadow-xs transition-colors"
                >
                  <XCircle size={15} /> Tolak / Revisi Berkas
                </button>

                <button
                  type="button"
                  onClick={handleApprove}
                  className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold cursor-pointer shadow-xs transition-colors"
                >
                  <CheckCircle size={15} /> Setujui Usulan (Ke TTE)
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
