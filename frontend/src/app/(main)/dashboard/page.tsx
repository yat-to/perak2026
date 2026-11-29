"use client";
import React from "react";
import {
  Users,
  CheckCircle2,
  Clock,
  XCircle,
  MapPin,
  GraduationCap,
  TrendingUp,
  Download,
  Building2,
  FileCheck2
} from "lucide-react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from "chart.js";
import { Bar, Doughnut } from "react-chartjs-2";
import { dashboardMetrics, top5Kecamatan, pendaftarByPendidikan } from "@/data/ak1Data";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

export default function DashboardPage() {
  // Chart data for Top 5 Kecamatan
  const kecamatanChartData = {
    labels: top5Kecamatan.map((k) => k.kecamatan),
    datasets: [
      {
        label: "Jumlah Permohonan AK-1",
        data: top5Kecamatan.map((k) => k.jumlah),
        backgroundColor: [
          "rgba(37, 99, 235, 0.85)", // Blue-600
          "rgba(59, 130, 246, 0.85)", // Blue-500
          "rgba(96, 165, 250, 0.85)", // Blue-400
          "rgba(147, 197, 253, 0.85)", // Blue-300
          "rgba(191, 219, 254, 0.85)", // Blue-200
        ],
        borderColor: [
          "#1d4ed8",
          "#2563eb",
          "#3b82f6",
          "#60a5fa",
          "#93c5fd",
        ],
        borderWidth: 1,
        borderRadius: 8,
      },
    ],
  };

  const kecamatanChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: (context: any) => ` ${context.parsed.y} Pemohon Kartu Kuning`,
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { font: { size: 12, weight: 600 as any } },
      },
      y: {
        grid: { color: "rgba(0, 0, 0, 0.05)" },
        ticks: { stepSize: 100 },
        beginAtZero: true,
      },
    },
  };

  // Chart data Doughnut untuk persentase jenjang pendidikan
  const pendidikanChartData = {
    labels: pendaftarByPendidikan.map((p) => p.jenjang),
    datasets: [
      {
        data: pendaftarByPendidikan.map((p) => p.total),
        backgroundColor: [
          "#94a3b8", // SD
          "#64748b", // SMP
          "#3b82f6", // SMA/SMK
          "#10b981", // D3
          "#8b5cf6", // S1
          "#f59e0b", // S2
        ],
        borderWidth: 2,
        borderColor: "#ffffff",
      },
    ],
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-900 rounded-2xl p-6 text-white shadow-md">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm text-xs font-medium text-blue-100 mb-2">
            <Building2 size={14} />
            Dinas Tenaga Kerja dan Transmigrasi Kab. Konawe Selatan
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
            Dashboard Penerbitan Kartu Kuning (AK-1)
          </h1>
          <p className="text-sm text-blue-100 mt-1">
            Monitoring data pendaftar pencari kerja, verifikasi usulan, dan statistik pendidikan Kabupaten Konawe Selatan.
          </p>
        </div>
        <div className="flex items-center gap-3 self-start sm:self-auto">
          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 px-4 py-2 bg-white/15 hover:bg-white/25 backdrop-blur-md rounded-xl text-xs font-semibold text-white border border-white/20 transition-all cursor-pointer"
          >
            <Download size={14} /> Cetak Ringkasan
          </button>
        </div>
      </div>

      {/* 1. 4 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Total Pendaftar */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-xs hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute right-3 top-3 w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
            <Users size={24} />
          </div>
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
            Total Pendaftar
          </p>
          <div className="mt-3 flex items-baseline gap-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
              {dashboardMetrics.totalPendaftar.toLocaleString("id-ID")}
            </h2>
            <span className="text-xs font-semibold text-gray-400">Jiwa</span>
          </div>
          <p className="text-[11px] font-medium text-blue-600 mt-2 flex items-center gap-1">
            <TrendingUp size={12} /> {dashboardMetrics.pertumbuhanBulanIni}
          </p>
        </div>

        {/* Card 2: Diterima */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-xs hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute right-3 top-3 w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
            <CheckCircle2 size={24} />
          </div>
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
            Jumlah Diterima / Terbit
          </p>
          <div className="mt-3 flex items-baseline gap-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-emerald-600">
              {dashboardMetrics.diterima.toLocaleString("id-ID")}
            </h2>
            <span className="text-xs font-semibold text-gray-400">
              ({((dashboardMetrics.diterima / dashboardMetrics.totalPendaftar) * 100).toFixed(1)}%)
            </span>
          </div>
          <p className="text-[11px] font-medium text-gray-500 mt-2 flex items-center gap-1">
            <FileCheck2 size={12} className="text-emerald-500" /> Dokumen AK-1 Sah & TTE Kadis
          </p>
        </div>

        {/* Card 3: Sedang Diproses */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-xs hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute right-3 top-3 w-12 h-12 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
            <Clock size={24} />
          </div>
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
            Sedang Diproses
          </p>
          <div className="mt-3 flex items-baseline gap-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-amber-600">
              {dashboardMetrics.diproses.toLocaleString("id-ID")}
            </h2>
            <span className="text-xs font-semibold text-gray-400">
              ({((dashboardMetrics.diproses / dashboardMetrics.totalPendaftar) * 100).toFixed(1)}%)
            </span>
          </div>
          <p className="text-[11px] font-medium text-gray-500 mt-2">
            Tahap Verifikasi Berkas & Antrean TTE
          </p>
        </div>

        {/* Card 4: Ditolak */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-xs hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute right-3 top-3 w-12 h-12 bg-rose-50 text-rose-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
            <XCircle size={24} />
          </div>
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
            Jumlah Ditolak / Revisi
          </p>
          <div className="mt-3 flex items-baseline gap-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-rose-600">
              {dashboardMetrics.ditolak.toLocaleString("id-ID")}
            </h2>
            <span className="text-xs font-semibold text-gray-400">
              ({((dashboardMetrics.ditolak / dashboardMetrics.totalPendaftar) * 100).toFixed(1)}%)
            </span>
          </div>
          <p className="text-[11px] font-medium text-rose-500 mt-2">
            Dokumen buram / tidak memenuhi syarat
          </p>
        </div>
      </div>

      {/* 2. Statistik 5 Kecamatan Terbanyak Permohonan */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 p-5 shadow-xs">
          <div className="flex items-center justify-between pb-4 border-b border-gray-100">
            <div>
              <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
                <MapPin size={18} className="text-blue-600" />
                Grafik 5 Kecamatan Terbanyak Pemohon AK-1
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">
                Wilayah dengan intensitas permohonan kartu tanda pencari kerja tertinggi di Kab. Konawe Selatan
              </p>
            </div>
            <span className="text-xs font-semibold text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              Top 5 Teratas
            </span>
          </div>

          <div className="h-64 mt-4">
            <Bar data={kecamatanChartData} options={kecamatanChartOptions} />
          </div>
        </div>

        {/* List Ringkasan 5 Kecamatan */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-gray-900 mb-1">
              Rincian 5 Kecamatan Terbanyak
            </h3>
            <p className="text-xs text-gray-500 mb-4">
              Persentase terhadap total permohonan kabupaten
            </p>

            <div className="space-y-3.5">
              {top5Kecamatan.map((kec) => (
                <div key={kec.kecamatan} className="group">
                  <div className="flex items-center justify-between text-xs font-medium mb-1">
                    <span className="flex items-center gap-2 text-gray-800">
                      <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-700 text-[10px] font-bold flex items-center justify-center">
                        {kec.rank}
                      </span>
                      <span className="font-semibold">{kec.kecamatan}</span>
                    </span>
                    <span className="text-gray-900 font-bold">
                      {kec.jumlah} <span className="text-gray-400 font-normal">({kec.persentase}%)</span>
                    </span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${kec.persentase * 2.5}%` }}
                    />
                  </div>
                  <p className="text-[10px] text-gray-400 mt-0.5 italic">{kec.keterangan}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-gray-100 text-[11px] text-gray-500 flex items-center justify-between">
            <span>Total Top 5:</span>
            <span className="font-bold text-gray-800">
              {top5Kecamatan.reduce((acc, curr) => acc + curr.jumlah, 0)} Pemohon (91.4%)
            </span>
          </div>
        </div>
      </div>

      {/* 3. Data Tabel Pendaftar Berdasarkan Pendidikan Terakhir */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-xs overflow-hidden">
          <div className="p-5 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
                <GraduationCap size={18} className="text-indigo-600" />
                Tabel Pendaftar Berdasarkan Tingkat Pendidikan Terakhir
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">
                Klasifikasi pencari kerja terdaftar berdasarkan jenjang pendidikan formal
              </p>
            </div>
            <div className="text-xs text-gray-500 font-medium">
              Total Sampel: <strong className="text-gray-800">{dashboardMetrics.totalPendaftar} Orang</strong>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-gray-50/80 border-b border-gray-200 text-gray-600 font-semibold uppercase tracking-wider text-[11px]">
                  <th className="py-3.5 px-4">No</th>
                  <th className="py-3.5 px-4">Jenjang Pendidikan Terakhir</th>
                  <th className="py-3.5 px-4 text-center">Laki-Laki</th>
                  <th className="py-3.5 px-4 text-center">Perempuan</th>
                  <th className="py-3.5 px-4 text-center">Jumlah Total</th>
                  <th className="py-3.5 px-4 text-right">Persentase</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {pendaftarByPendidikan.map((item, idx) => (
                  <tr key={item.jenjang} className="hover:bg-blue-50/40 transition-colors">
                    <td className="py-3 px-4 text-gray-400 font-medium">{idx + 1}</td>
                    <td className="py-3 px-4 font-semibold text-gray-800 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                      {item.jenjang}
                    </td>
                    <td className="py-3 px-4 text-center text-gray-600">{item.lakiLaki} orang</td>
                    <td className="py-3 px-4 text-center text-gray-600">{item.perempuan} orang</td>
                    <td className="py-3 px-4 text-center font-bold text-gray-900">
                      {item.total} orang
                    </td>
                    <td className="py-3 px-4 text-right">
                      <span className="inline-block px-2.5 py-0.5 rounded-full font-bold bg-indigo-50 text-indigo-700 text-[11px]">
                        {item.persentase}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-gray-50 font-bold border-t-2 border-gray-200 text-gray-900 text-xs">
                  <td colSpan={2} className="py-3 px-4 text-right uppercase">
                    Total Keseluruhan:
                  </td>
                  <td className="py-3 px-4 text-center">
                    {pendaftarByPendidikan.reduce((a, b) => a + b.lakiLaki, 0)}
                  </td>
                  <td className="py-3 px-4 text-center">
                    {pendaftarByPendidikan.reduce((a, b) => a + b.perempuan, 0)}
                  </td>
                  <td className="py-3 px-4 text-center text-blue-700 font-extrabold">
                    {pendaftarByPendidikan.reduce((a, b) => a + b.total, 0)}
                  </td>
                  <td className="py-3 px-4 text-right text-blue-700">100.0%</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* Visualisasi Donut Chart Distribusi Pendidikan */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-gray-900 mb-1">
              Distribusi Jenjang Pendidikan
            </h3>
            <p className="text-xs text-gray-500 mb-4">
              Mayoritas pencari kerja berpendidikan SMA/SMK (52.5%) & Sarjana S1 (22.7%)
            </p>
            <div className="h-52 relative flex items-center justify-center">
              <Doughnut
                data={pendidikanChartData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  cutout: "65%",
                  plugins: {
                    legend: {
                      position: "bottom",
                      labels: { boxWidth: 10, font: { size: 10 } },
                    },
                  },
                }}
              />
            </div>
          </div>
          <div className="mt-3 bg-blue-50/70 p-3 rounded-xl border border-blue-100 text-[11px] text-blue-800">
            <strong>Catatan Disnaker:</strong> Lulusan SMA/SMK dan Sarjana di Konawe Selatan mendominasi permohonan untuk melamar di kawasan pertambangan, perbankan, dan perkantoran Pemda.
          </div>
        </div>
      </div>
    </div>
  );
}
