"use client";
import React, { useState } from "react";
import {
  Printer,
  Search,
  CheckCircle,
  Eye,
  Download,
  QrCode,
  Building2,
  Calendar,
  X,
  FileText
} from "lucide-react";
import { initialPelamarData } from "@/data/ak1Data";
import { Pelamar } from "@/types";

export default function CetakKartuPage() {
  const [pelamarList] = useState<Pelamar[]>(
    initialPelamarData.filter(
      (p) => p.status === "Kartu Dicetak" || p.status === "Selesai TTE"
    )
  );
  const [search, setSearch] = useState("");
  const [selectedPelamar, setSelectedPelamar] = useState<Pelamar | null>(null);

  const filteredData = pelamarList.filter((item) => {
    return (
      item.namaLengkap.toLowerCase().includes(search.toLowerCase()) ||
      item.nik.includes(search) ||
      (item.nomorAk1 && item.nomorAk1.toLowerCase().includes(search.toLowerCase()))
    );
  });

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-5 rounded-2xl border border-gray-100 shadow-xs">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full mb-1">
            <Printer size={13} className="text-blue-600" /> Penerbitan Dokumen Resmi
          </div>
          <h1 className="text-xl font-bold text-gray-900 tracking-tight">
            Pencetakan Kartu Tanda Pencari Kerja (AK-1)
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Daftar kartu kuning yang telah diverifikasi dan ditandatangani secara elektronik (TTE) oleh Kepala Dinas, siap dicetak secara fisik maupun diunduh format digital.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-semibold">
            {pelamarList.length} Kartu Siap Terbit
          </span>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-xs flex items-center">
        <Search size={16} className="text-gray-400 mr-2 shrink-0" />
        <input
          type="text"
          placeholder="Cari berdasarkan No. AK-1, NIK, atau Nama Pemohon..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="text-xs w-full focus:outline-none text-gray-800"
        />
      </div>

      {/* Grid Kartu Siap Cetak */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredData.map((pelamar) => (
          <div
            key={pelamar.id}
            className="bg-white rounded-2xl border border-gray-200 shadow-xs hover:shadow-md transition-all p-5 flex flex-col justify-between group relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-blue-500/10 to-transparent pointer-events-none rounded-bl-full" />

            <div>
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-3">
                  <img
                    src={pelamar.fotoUrl}
                    alt={pelamar.namaLengkap}
                    className="w-12 h-14 rounded-lg object-cover border-2 border-gray-200 shadow-xs"
                  />
                  <div>
                    <h3 className="font-bold text-sm text-gray-900 group-hover:text-blue-600 transition-colors">
                      {pelamar.namaLengkap}
                    </h3>
                    <p className="text-[11px] font-mono text-gray-500">{pelamar.nik}</p>
                    <span className="inline-block px-2 py-0.5 bg-blue-50 text-blue-700 rounded text-[10px] font-bold mt-1">
                      {pelamar.pendidikanTerakhir} • Kec. {pelamar.kecamatan}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-1.5 text-xs bg-gray-50 p-3 rounded-xl border border-gray-100 mb-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400 text-[10px]">Nomor AK-1:</span>
                  <span className="font-mono font-bold text-blue-700 text-[11px]">
                    {pelamar.nomorAk1 || "7405/AK-1/2026/00142"}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400 text-[10px]">Tgl TTE:</span>
                  <span className="font-medium text-gray-700 text-[11px]">{pelamar.tglTte || "2026-01-16"}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400 text-[10px]">Masa Berlaku:</span>
                  <span className="font-medium text-emerald-700 text-[11px]">s.d. 2028 (2 Tahun)</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2 border-t border-gray-100">
              <button
                onClick={() => setSelectedPelamar(pelamar)}
                className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold transition-colors cursor-pointer shadow-xs"
              >
                <Eye size={13} /> Lihat & Cetak AK-1
              </button>
            </div>
          </div>
        ))}

        {filteredData.length === 0 && (
          <div className="col-span-full bg-white rounded-2xl p-12 text-center border border-gray-200">
            <Printer size={40} className="mx-auto text-gray-400 mb-3" />
            <h4 className="text-sm font-bold text-gray-800">Tidak ada kartu yang siap dicetak</h4>
            <p className="text-xs text-gray-500 mt-1">
              Pastikan usulan kartu kuning telah diverifikasi dan ditandatangani oleh Kepala Dinas di menu Penandatanganan TTE.
            </p>
          </div>
        )}
      </div>

      {/* MODAL PRATINJAU KARTU KUNING (AK-1) RESMI PEMKAB KONAWE SELATAN */}
      {selectedPelamar && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 print:p-0 print:bg-white">
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[96vh] flex flex-col shadow-2xl overflow-hidden print:max-h-none print:shadow-none print:rounded-none">
            {/* Header Dialog (Hidden in print) */}
            <div className="p-4 bg-gray-900 text-white flex items-center justify-between print:hidden">
              <div className="flex items-center gap-2">
                <Printer size={18} />
                <h3 className="font-bold text-sm">Pratinjau Kartu Kuning (AK-1) Resmi</h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrint}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold cursor-pointer transition-colors"
                >
                  <Printer size={14} /> Cetak / Print Sekarang
                </button>
                <button
                  onClick={() => setSelectedPelamar(null)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* PREVIEW KARTU KUNING (FORMAT STANDAR DEPNAKERTRANS) */}
            <div className="p-6 overflow-y-auto flex-1 bg-amber-50/20 print:p-4 print:bg-white">
              <div className="border-2 border-gray-800 p-6 bg-white rounded-xl shadow-xs text-gray-900 space-y-4 print:border-black print:rounded-none">
                {/* Kop Surat */}
                <div className="text-center border-b-2 border-black pb-3">
                  <p className="text-xs font-bold uppercase tracking-widest text-gray-700">
                    Pemerintah Kabupaten Konawe Selatan
                  </p>
                  <h2 className="text-base sm:text-lg font-black uppercase text-gray-900">
                    Dinas Tenaga Kerja dan Transmigrasi
                  </h2>
                  <p className="text-[10px] text-gray-600">
                    Kompleks Perkantoran Pemerintah Daerah Kab. Konawe Selatan, Andoolo • Kodepos 93811
                  </p>
                  <div className="mt-2 inline-block px-4 py-1 bg-amber-100 text-amber-900 border border-amber-300 font-extrabold text-xs tracking-wider uppercase rounded">
                    Kartu Tanda Bukti Pendaftaran Pencari Kerja (AK-1)
                  </div>
                </div>

                {/* Nomor AK-1 dan Info Pendaftaran */}
                <div className="flex justify-between items-center text-xs border-b border-gray-300 pb-2">
                  <div>
                    <span className="font-bold">Nomor Pendaftaran: </span>
                    <span className="font-mono text-gray-700">{selectedPelamar.noPendaftaran}</span>
                  </div>
                  <div>
                    <span className="font-bold">Nomor Induk Pencari Kerja (AK-1): </span>
                    <span className="font-mono font-bold text-blue-800">
                      {selectedPelamar.nomorAk1 || "7405/AK-1/2026/00142"}
                    </span>
                  </div>
                </div>

                {/* Badan Kartu: Foto & Biodata */}
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-start">
                  {/* Foto 3x4 */}
                  <div className="sm:col-span-1 flex flex-col items-center">
                    <div className="w-28 h-36 border-2 border-black p-1 bg-white">
                      <img
                        src={selectedPelamar.fotoUrl}
                        alt={selectedPelamar.namaLengkap}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="text-[10px] text-gray-500 mt-1 font-semibold">Pas Foto 3x4 Resmi</span>
                  </div>

                  {/* Biodata */}
                  <div className="sm:col-span-3 text-xs space-y-1.5">
                    <div className="grid grid-cols-3">
                      <span className="font-semibold text-gray-600">1. NIK</span>
                      <span className="col-span-2 font-mono font-bold">: {selectedPelamar.nik}</span>
                    </div>
                    <div className="grid grid-cols-3">
                      <span className="font-semibold text-gray-600">2. Nama Lengkap</span>
                      <span className="col-span-2 font-bold uppercase">: {selectedPelamar.namaLengkap}</span>
                    </div>
                    <div className="grid grid-cols-3">
                      <span className="font-semibold text-gray-600">3. Tempat / Tgl. Lahir</span>
                      <span className="col-span-2">: {selectedPelamar.tempatLahir}, {selectedPelamar.tanggalLahir}</span>
                    </div>
                    <div className="grid grid-cols-3">
                      <span className="font-semibold text-gray-600">4. Jenis Kelamin / Agama</span>
                      <span className="col-span-2">: {selectedPelamar.jenisKelamin} / {selectedPelamar.agama}</span>
                    </div>
                    <div className="grid grid-cols-3">
                      <span className="font-semibold text-gray-600">5. Status Pernikahan</span>
                      <span className="col-span-2">: {selectedPelamar.statusPernikahan}</span>
                    </div>
                    <div className="grid grid-cols-3">
                      <span className="font-semibold text-gray-600">6. Alamat Tempat Tinggal</span>
                      <span className="col-span-2">: {selectedPelamar.alamat}, Kec. {selectedPelamar.kecamatan}, Kab. Konawe Selatan</span>
                    </div>
                    <div className="grid grid-cols-3">
                      <span className="font-semibold text-gray-600">7. Pendidikan Terakhir</span>
                      <span className="col-span-2 font-semibold text-blue-900">: {selectedPelamar.pendidikanTerakhir} - {selectedPelamar.jurusanTerakhir}</span>
                    </div>
                    <div className="grid grid-cols-3">
                      <span className="font-semibold text-gray-600">8. Keterampilan / Minat</span>
                      <span className="col-span-2">: {selectedPelamar.riwayatJabatan[0]?.namaJabatan || "Operator & Administrasi Umum"}</span>
                    </div>
                  </div>
                </div>

                {/* Ketentuan Kartu */}
                <div className="bg-gray-50 border border-gray-200 p-2.5 rounded text-[10px] text-gray-600 space-y-1">
                  <p className="font-bold text-gray-800">KETENTUAN PENGGUNAAN KARTU KUNING (AK-1):</p>
                  <p>1. Berlaku selama 2 (dua) tahun sejak tanggal diterbitkan.</p>
                  <p>2. Wajib melapor setiap 6 (enam) bulan sekali apabila belum ditempatkan bekerja.</p>
                  <p>3. Apabila telah diterima bekerja, kartu ini wajib dikembalikan ke Disnakertrans Kab. Konawe Selatan.</p>
                </div>

                {/* Footer Tanda Tangan TTE */}
                <div className="pt-2 flex justify-between items-end text-xs">
                  <div className="text-center w-36">
                    <p className="text-[11px] text-gray-600">Tanda Tangan Pemilik,</p>
                    <div className="h-14"></div>
                    <p className="font-bold border-b border-black uppercase text-[11px]">
                      {selectedPelamar.namaLengkap}
                    </p>
                  </div>

                  <div className="text-center w-60">
                    <p className="text-[11px] text-gray-600">
                      Andoolo, {selectedPelamar.tglTte || "16 Januari 2026"}
                    </p>
                    <p className="text-[10px] font-bold uppercase">
                      Kepala Dinas Tenaga Kerja dan Transmigrasi Kabupaten Konawe Selatan
                    </p>

                    {/* QR Code Simulasi BSrE */}
                    <div className="my-1.5 flex flex-col items-center">
                      <div className="w-16 h-16 border border-gray-300 p-1 rounded bg-white flex items-center justify-center shadow-xs">
                        <QrCode size={52} className="text-gray-900" />
                      </div>
                      <span className="text-[9px] text-gray-500 font-mono mt-0.5">
                        TTE Tersertifikasi BSrE - BSSN
                      </span>
                    </div>

                    <p className="font-bold border-b border-black text-[11px]">
                      {selectedPelamar.pejabatTte || "Drs. H. Aris Mahmud, M.Si"}
                    </p>
                    <p className="text-[10px] text-gray-600">NIP. 19680715 199403 1 008</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer (Hidden in print) */}
            <div className="p-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between print:hidden">
              <span className="text-xs text-gray-500">
                Format resmi sesuai PERMENAKER No. 39 Tahun 2016 tentang Penempatan Tenaga Kerja.
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSelectedPelamar(null)}
                  className="px-4 py-2 border border-gray-300 rounded-xl text-xs font-semibold text-gray-700 hover:bg-gray-100 cursor-pointer"
                >
                  Tutup
                </button>
                <button
                  onClick={handlePrint}
                  className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold cursor-pointer"
                >
                  <Printer size={14} /> Cetak Kartu
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

