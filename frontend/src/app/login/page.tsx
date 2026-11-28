"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppStore } from "@/lib/api";
import { KeyRound, User, AlertCircle, Building2, ShieldCheck, ArrowRight } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { login, loading, error, isAuthenticated, clearError } = useAppStore();
  const [form, setForm] = useState({ username: "", password: "" });

  // Redirect ke dashboard bila sudah terautentikasi
  useEffect(() => {
    if (isAuthenticated) {
      router.push("/dashboard");
    }
  }, [isAuthenticated, router]);

  // Bersihkan error saat unmount
  useEffect(() => {
    return () => clearError();
  }, [clearError]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.username.trim() || !form.password) {
      return;
    }

    const success = await login(form.username, form.password);
    if (success) {
      router.push("/dashboard");
    }
  };

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Left Panel - Branding (Konawe Selatan) */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-gradient-to-br from-blue-700 via-indigo-800 to-slate-900 items-center justify-center p-12 overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M0 40L40 0H20L0 20M40 40V20L20 40" stroke="currentColor" strokeWidth="2" fill="none"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-pattern)"/>
          </svg>
        </div>
        
        <div className="relative z-10 text-white max-w-lg space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold text-blue-100">
            <Building2 size={16} /> Disnakertrans Kab. Konawe Selatan
          </div>

          <h1 className="text-4xl sm:text-5xl font-black leading-tight tracking-tight">
            SI-AK1 PERAK <br />
            <span className="text-blue-300">Konawe Selatan</span>
          </h1>

          <p className="text-base text-blue-100/90 leading-relaxed font-normal">
            Sistem Informasi Pelayanan & Pencetakan Kartu Tanda Pencari Kerja (Kartu Kuning / AK-1) secara digital dan terintegrasi Tanda Tangan Elektronik (TTE) tersertifikasi resmi.
          </p>

          <div className="pt-4 border-t border-white/15 grid grid-cols-2 gap-4 text-xs text-blue-200">
            <div className="flex items-center gap-2">
              <ShieldCheck className="text-emerald-400 w-5 h-5 shrink-0" />
              <span>Otorisasi Resmi BSrE - BSSN</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="text-emerald-400 w-5 h-5 shrink-0" />
              <span>Backend Server Terkoneksi</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-4 sm:p-8 lg:p-12">
        <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-gray-100 p-8 sm:p-10">
          <div className="mb-8">
            <div className="lg:hidden inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold mb-3">
              <Building2 size={14} /> SI-AK1 Konawe Selatan
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
              Login Petugas & Pelamar
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-1.5">
              Masukkan username (atau NIK) dan password yang terdaftar di database sistem.
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 flex items-start gap-3 text-red-700 animate-in fade-in duration-200">
              <AlertCircle className="w-5 h-5 mt-0.5 shrink-0 text-red-600" />
              <div className="text-xs font-semibold leading-relaxed">{error}</div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                Username / NIK
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                  <User className="h-4 w-4" />
                </div>
                <input
                  type="text"
                  placeholder="Username atau 16 Digit NIK"
                  value={form.username}
                  onChange={(e) => setForm({ ...form, username: e.target.value })}
                  required
                  className="block w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm shadow-xs placeholder-gray-400 focus:outline-none focus:border-blue-600 focus:bg-white text-gray-900 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                  <KeyRound className="h-4 w-4" />
                </div>
                <input
                  type="password"
                  placeholder="Masukkan kata sandi akun"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  required
                  className="block w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm shadow-xs placeholder-gray-400 focus:outline-none focus:border-blue-600 focus:bg-white text-gray-900 transition-all font-mono"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex justify-center items-center gap-2 py-3 px-4 rounded-xl shadow-md text-xs sm:text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none disabled:opacity-70 disabled:cursor-not-allowed transition-all active:scale-[0.99] cursor-pointer"
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Memverifikasi Akun...</span>
                </div>
              ) : (
                <>
                  <span>Masuk ke Sistem SI-AK1</span>
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-5 border-t border-gray-100 text-center">
            <p className="text-[11px] text-gray-500 font-medium">
              Dinas Tenaga Kerja dan Transmigrasi Kabupaten Konawe Selatan
            </p>
            <p className="text-[10px] text-gray-400 mt-1">
              Backend Endpoint: Express MySQL ({process.env.NEXT_PUBLIC_API_URL || "http://localhost:5043"})
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
