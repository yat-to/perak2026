"use client";
import React, { useState } from "react";
import {
  PenTool,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Search,
  Lock,
  QrCode,
  X,
  LayoutGrid,
  List,
  MapPin,
  Calendar,
  UserCheck,
  FileCheck2
} from "lucide-react";
import { initialPelamarData } from "@/data/ak1Data";
import { Pelamar } from "@/types";

export default function PenandatangananTtePage() {
  const [pelamarList, setPelamarList] = useState<Pelamar[]>(initialPelamarData);
  const [search, setSearch] = useState("");
  const [selectedPelamar, setSelectedPelamar] = useState<Pelamar | null>(null);
  const [passphrase, setPassphrase] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeTab, setActiveTab] = useState<"antrean" | "selesai">("antrean");
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid"); // Default GRID VIEW

  const kadisInfo = {
    nama: "Drs. H. Aris Mahmud, M.Si",
    nip: "19680715 199403 1 008",
    jabatan: "Kepala Dinas Tenaga Kerja dan Transmigrasi Kabupaten Konawe Selatan",
    sertifikatOtoritas: "BSrE - Badan Siber dan Sandi Negara (BSSN RI)"
  };

  const filteredData = pelamarList.filter((item) => {
    const matchesSearch =
      item.namaLengkap.toLowerCase().includes(search.toLowerCase()) ||
      item.nik.includes(search) ||
      item.noPendaftaran.toLowerCase().includes(search.toLowerCase());

    if (!matchesSearch) return false;

    if (activeTab === "antrean") {
      return item.status === "Siap TTE";
    } else {
      return item.status === "Selesai TTE" || item.status === "Kartu Dicetak";
    }
  });

  const handleExecuteTte = () => {
    if (!selectedPelamar) return;
    if (!passphrase.trim()) {
      alert("Harap masukkan Passphrase / PIN Tanda Tangan Elektronik Anda!");
      return;
    }

    setIsProcessing(true);
    setTimeout(() => {
      const generatedNoAk1 =
        selectedPelamar.nomorAk1 ||
        `7405/AK-1/2026/${String(Math.floor(Math.random() * 90000) + 10000)}`;

      const updated: Pelamar = {
        ...selectedPelamar,
        status: "Kartu Dicetak",
        nomorAk1: generatedNoAk1,
        tglTte: new Date().toISOString().split("T")[0],
        pejabatTte: kadisInfo.nama
      };

      setPelamarList(pelamarList.map((p) => (p.id === updated.id ? updated : p)));
      setIsProcessing(false);
      setSelectedPelamar(null);
      setPassphrase("");
      alert(
        `Sukses! Dokumen AK-1 atas nama ${updated.namaLengkap} telah ditandatangani secara elektronik (TTE) dan siap dicetak.`
      );
    }, 800);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-5 rounded-2xl border border-gray-100 shadow-xs">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-full mb-1">
            <PenTool size={13} className="text-purple-600" /> Otorisasi Dokumen Resmi
          </div>
          <h1 className="text-xl font-bold text-gray-900 tracking-tight">
            Penandatanganan Tanda Tangan Elektronik (TTE)
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Daftar usulan kartu kuning (AK-1) yang telah lolos verifikasi berkas oleh admin/verifikator dan siap ditandatangani secara elektronik oleh Kepala Dinas.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab("antrean")}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
              activeTab === "antrean"
                ? "bg-purple-700 text-white shadow-xs"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Siap TTE ({pelamarList.filter((p) => p.status === "Siap TTE").length})
          </button>
          <button
            onClick={() => setActiveTab("selesai")}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
              activeTab === "selesai"
                ? "bg-emerald-700 text-white shadow-xs"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Sudah TTE ({pelamarList.filter((p) => p.status === "Selesai TTE" || p.status === "Kartu Dicetak").length})
          </button>
        </div>
      </div>

      {/* Info Pejabat Kadis */}
      <div className="bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 p-5 rounded-2xl text-white shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-xl bg-purple-500/20 border border-purple-400/30 flex items-center justify-center text-purple-200 shrink-0">
            <ShieldCheck size={26} />
          </div>
          <div>
            <span className="text-[10px] text-purple-200 uppercase tracking-widest font-bold">
              Pejabat Penandatangan Sertifikat Elektronik
            </span>
            <h3 className="font-bold text-sm sm:text-base">{kadisInfo.nama}</h3>
            <p className="text-xs text-purple-100 mt-0.5">
              NIP. {kadisInfo.nip} • {kadisInfo.jabatan}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 bg-white/10 rounded-xl border border-white/15 text-xs text-purple-100">
          <Lock size={14} className="text-emerald-400" />
          <span>Keamanan: <strong>BSrE - BSSN Certified</strong></span>
        </div>
      </div>

      {/* Search Input with View Mode Toggle */}
      <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:flex-1">
          <Search size={16} className="text-gray-400 mr-2 shrink-0" />
          <input
            type="text"
            placeholder="Cari berdasarkan nama pelamar, NIK, atau no registrasi..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="text-xs w-full focus:outline-none text-gray-800"
          />
        </div>

        {/* Toggle Grid vs Table */}
        <div className="flex items-center bg-gray-100 p-1 rounded-xl border border-gray-200 self-end sm:self-auto">
          <button
            onClick={() => setViewMode("grid")}
            className={`p-1.5 rounded-lg transition-all cursor-pointer ${
              viewMode === "grid"
                ? "bg-white text-purple-700 shadow-xs"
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
                ? "bg-white text-purple-700 shadow-xs"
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
              <div className="absolute top-0 right-0 w-28 h-28 bg-gradient-to-bl from-purple-500/10 to-transparent pointer-events-none rounded-bl-full" />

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
                      <h3 className="font-bold text-sm text-gray-900 group-hover:text-purple-700 transition-colors line-clamp-1">
                        {pelamar.namaLengkap}
                      </h3>
                      <p className="text-[11px] font-mono text-gray-500 font-medium">
                        NIK: {pelamar.nik}
                      </p>
                      <span className="text-[10px] font-mono font-semibold text-purple-700 bg-purple-50 px-2 py-0.5 rounded-md inline-block mt-0.5">
                        {pelamar.noPendaftaran}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Status Badge */}
                <div className="mb-3">
                  {pelamar.status === "Siap TTE" ? (
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-purple-100 text-purple-800 flex items-center gap-1 w-fit shadow-xs">
                      <Clock size={12} /> Siap TTE Kepala Dinas
                    </span>
                  ) : (
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 flex items-center gap-1 w-fit shadow-xs">
                      <CheckCircle2 size={12} /> Ter-TTE ({pelamar.nomorAk1})
                    </span>
                  )}
                </div>

                {/* Info Rincian */}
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
                      <MapPin size={12} className="text-purple-600" /> Kec. {pelamar.kecamatan}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-gray-400">Verifikator:</span>
                    <span className="font-medium text-gray-700 text-[11px]">
                      {pelamar.verifikatorNama || "Hasbullah, S.Sos"}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-gray-400">Sertifikasi:</span>
                    <span className="font-semibold text-emerald-700 text-[10px] flex items-center gap-1">
                      <Lock size={10} /> BSrE - BSSN Validated
                    </span>
                  </div>
                </div>

                {/* Catatan Verifikator Box */}
                <div className="mb-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-1">
                    Catatan Hasil Verifikasi:
                  </span>
                  <div className="p-2.5 rounded-lg bg-gray-50 border border-gray-200 text-[11px] text-gray-600 italic line-clamp-2">
                    {pelamar.catatanVerifikasi || "Berkas telah diperiksa dan dinyatakan sah untuk penandatanganan."}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-2 border-t border-gray-100">
                {pelamar.status === "Siap TTE" ? (
                  <button
                    onClick={() => setSelectedPelamar(pelamar)}
                    className="w-full flex items-center justify-center gap-1.5 py-2.5 px-4 bg-purple-700 hover:bg-purple-800 text-white rounded-xl text-xs font-semibold transition-colors cursor-pointer shadow-xs"
                  >
                    <PenTool size={14} /> TTE Sekarang (Kepala Dinas)
                  </button>
                ) : (
                  <div className="w-full flex items-center justify-center gap-1.5 py-2.5 px-4 bg-emerald-50 text-emerald-700 rounded-xl text-xs font-bold border border-emerald-200">
                    <CheckCircle2 size={15} /> Dokumen Telah Di-TTE
                  </div>
                )}
              </div>
            </div>
          ))}

          {filteredData.length === 0 && (
            <div className="col-span-full bg-white rounded-2xl p-12 text-center border border-gray-200">
              <PenTool size={40} className="mx-auto text-gray-400 mb-3" />
              <h4 className="text-sm font-bold text-gray-800">Tidak ada usulan dalam kategori ini</h4>
              <p className="text-xs text-gray-500 mt-1">
                Semua berkas pada tab ini telah ditandatangani atau belum siap di-TTE.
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
                  <th className="py-3 px-4">Nama Pelamar & Foto</th>
                  <th className="py-3 px-4">NIK & Pendidikan</th>
                  <th className="py-3 px-4">Kecamatan Domisili</th>
                  <th className="py-3 px-4">Diverifikasi Oleh</th>
                  <th className="py-3 px-4">Status & Catatan Verifikasi</th>
                  <th className="py-3 px-4 text-center">Aksi TTE</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredData.map((pelamar) => (
                  <tr key={pelamar.id} className="hover:bg-purple-50/20 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={pelamar.fotoUrl}
                          alt={pelamar.namaLengkap}
                          className="w-10 h-10 rounded-full object-cover border border-gray-200"
                        />
                        <div>
                          <p className="font-bold text-gray-900 text-xs">{pelamar.namaLengkap}</p>
                          <p className="text-[11px] font-mono text-purple-700 font-semibold">
                            {pelamar.noPendaftaran}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <p className="font-mono font-medium text-gray-800">{pelamar.nik}</p>
                      <p className="text-[11px] text-gray-500">
                        {pelamar.pendidikanTerakhir} - {pelamar.jurusanTerakhir}
                      </p>
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-gray-700">
                      Kec. {pelamar.kecamatan}
                    </td>
                    <td className="py-3.5 px-4">
                      <p className="font-medium text-gray-800 text-[11px]">
                        {pelamar.verifikatorNama || "Hasbullah, S.Sos"}
                      </p>
                      <p className="text-[10px] text-gray-400">Tgl: {pelamar.tglVerifikasi || "-"}</p>
                    </td>
                    <td className="py-3.5 px-4 max-w-xs">
                      {pelamar.status === "Siap TTE" ? (
                        <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-purple-100 text-purple-800 inline-block mb-1">
                          Siap TTE Kadis
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 inline-block mb-1">
                          ✓ TTE Selesai ({pelamar.nomorAk1})
                        </span>
                      )}
                      <p className="text-[11px] text-gray-500 line-clamp-1 italic">
                        {pelamar.catatanVerifikasi || "Berkas valid"}
                      </p>
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      {pelamar.status === "Siap TTE" ? (
                        <button
                          onClick={() => setSelectedPelamar(pelamar)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-purple-700 hover:bg-purple-800 text-white rounded-lg font-semibold text-xs transition-colors cursor-pointer shadow-xs"
                        >
                          <PenTool size={13} /> TTE Sekarang
                        </button>
                      ) : (
                        <div className="flex items-center justify-center gap-1 text-emerald-600 font-bold text-xs">
                          <CheckCircle2 size={15} /> Ter-TTE
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* MODAL OTORISASI TTE DENGAN PASSPHRASE */}
      {selectedPelamar && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            <div className="p-4 bg-purple-800 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <PenTool size={18} />
                <h3 className="font-bold text-sm">Penandatanganan Digital Kartu Kuning</h3>
              </div>
              <button
                onClick={() => setSelectedPelamar(null)}
                className="text-white/80 hover:text-white cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-5 space-y-4 text-xs">
              <div className="bg-purple-50 p-3.5 rounded-xl border border-purple-100 flex items-center gap-3">
                <img
                  src={selectedPelamar.fotoUrl}
                  alt={selectedPelamar.namaLengkap}
                  className="w-12 h-12 rounded-xl object-cover border border-purple-200"
                />
                <div>
                  <h4 className="font-bold text-gray-900 text-sm">{selectedPelamar.namaLengkap}</h4>
                  <p className="text-gray-600">NIK: {selectedPelamar.nik}</p>
                  <p className="text-purple-700 font-semibold">{selectedPelamar.noPendaftaran}</p>
                </div>
              </div>

              <div className="border border-gray-200 rounded-xl p-3 space-y-2 bg-gray-50/70">
                <div className="flex items-center justify-between text-gray-700">
                  <span className="text-gray-500">Penandatangan:</span>
                  <span className="font-bold">{kadisInfo.nama}</span>
                </div>
                <div className="flex items-center justify-between text-gray-700">
                  <span className="text-gray-500">Jabatan:</span>
                  <span className="font-medium text-right">Kepala Disnakertrans Kab. Konawe Selatan</span>
                </div>
                <div className="flex items-center justify-between text-gray-700">
                  <span className="text-gray-500">Sertifikat:</span>
                  <span className="text-emerald-700 font-semibold">BSrE - BSSN RI (Aktif)</span>
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-1 flex items-center gap-1.5">
                  <Lock size={14} className="text-purple-700" />
                  Masukkan Passphrase / PIN TTE Anda:
                </label>
                <input
                  type="password"
                  placeholder="Masukkan 6-8 digit kode keamanan TTE"
                  value={passphrase}
                  onChange={(e) => setPassphrase(e.target.value)}
                  className="w-full border border-gray-300 rounded-xl p-2.5 text-xs focus:outline-none focus:border-purple-600 font-mono text-gray-800"
                />
                <p className="text-[10px] text-gray-400 mt-1">
                  *Untuk simulasi sistem, Anda dapat mengetikkan PIN apa saja (misal: 123456).
                </p>
              </div>

              <div className="bg-amber-50 p-3 rounded-xl border border-amber-200 text-amber-800 text-[11px] leading-relaxed">
                Dengan menekan tombol tanda tangan, dokumen AK-1 ini akan diterbitkan secara sah, memuat stempel QR-Code resmi, dan data langsung tersinkron ke halaman cetak kartu.
              </div>
            </div>

            <div className="p-4 bg-gray-50 border-t border-gray-100 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setSelectedPelamar(null)}
                className="px-4 py-2 border border-gray-300 rounded-xl text-xs font-semibold text-gray-700 hover:bg-gray-100 cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={isProcessing}
                onClick={handleExecuteTte}
                className="flex items-center gap-1.5 px-4 py-2 bg-purple-700 hover:bg-purple-800 text-white rounded-xl text-xs font-semibold shadow-xs cursor-pointer transition-colors disabled:opacity-50"
              >
                <PenTool size={14} />
                {isProcessing ? "Menghasilkan TTE..." : "Tandatangani Dokumen"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
