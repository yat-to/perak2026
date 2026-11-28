"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Bell, Search, User, ChevronDown, LogOut, Settings, Menu, Shield, PanelLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/lib/api';

interface NavbarProps {
    onMenuClick: () => void;
    sidebarOpen?: boolean;
}

export default function Navbar({ onMenuClick, sidebarOpen = true }: NavbarProps) {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const router = useRouter();
    const logout = useAppStore((state) => state.logout);
    const user = useAppStore((state) => state.user);

    const displayName = user?.name || user?.nama || "Admin Pelayanan AK-1";
    const displayRole = user?.menu_klp === '1'
        ? 'Superadmin'
        : user?.menu_klp === '2'
        ? 'Verifikator'
        : user?.menu_klp === '3'
        ? 'Kepala Dinas'
        : 'Disnakertrans Kab. Konawe Selatan';

    const initials = displayName
        .split(' ')
        .map((n: string) => n[0])
        .slice(0, 2)
        .join('')
        .toUpperCase() || 'AD';

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <nav className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-4 sm:px-6 sticky top-0 z-30">
            <div className="flex items-center gap-3">
                <button
                    type="button"
                    onClick={onMenuClick}
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-gray-500 hover:text-gray-800 hover:bg-gray-100 transition-colors cursor-pointer"
                    aria-label="Toggle Sidebar"
                    title={sidebarOpen ? "Tutup Sidebar" : "Buka Sidebar"}
                >
                    <PanelLeft size={19} strokeWidth={1.8} />
                </button>

                <div className="hidden md:flex items-center bg-gray-50 border border-gray-200 px-3 py-1.5 rounded-lg w-72 focus-within:border-blue-500 focus-within:bg-white transition-all">
                    <Search size={16} className="text-gray-400 shrink-0" />
                    <input
                        type="text"
                        placeholder="Cari NIK, nama pelamar, atau berkas..."
                        className="bg-transparent border-none focus:outline-none ml-2 text-xs w-full text-gray-700"
                    />
                </div>
            </div>

            <div className="flex items-center gap-3 ml-auto">
                <div className="hidden sm:flex items-center gap-2 px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full text-xs font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    <span>Tahun Anggaran 2026</span>
                </div>

                <button 
                    className="relative p-2 text-gray-500 hover:bg-gray-100 rounded-lg transition-colors"
                    title="Notifikasi"
                >
                    <Bell size={18} />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                </button>

                <div className="h-6 w-[1px] bg-gray-200 mx-1"></div>

                <div className="relative" ref={dropdownRef}>
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="flex items-center gap-2.5 hover:bg-gray-50 p-1.5 rounded-lg transition-colors"
                    >
                        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white text-xs font-bold shadow-sm">
                            {initials}
                        </div>
                        <div className="hidden sm:block text-left">
                            <p className="text-xs font-semibold text-gray-800 leading-tight truncate max-w-[140px]">
                                {displayName}
                            </p>
                            <p className="text-[10px] text-gray-500 leading-none mt-0.5 truncate max-w-[140px]">
                                {displayRole}
                            </p>
                        </div>
                        <ChevronDown size={14} className={`text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                    </button>

                    <div 
                        className={`absolute right-0 mt-2 w-56 bg-white border border-gray-200 rounded-xl shadow-lg py-1.5 z-50 transition-all duration-200 origin-top-right ${
                            isOpen ? 'scale-100 opacity-100 visible' : 'scale-95 opacity-0 invisible pointer-events-none'
                        }`}
                    >
                        <div className="px-4 py-2 border-b border-gray-100 sm:hidden">
                            <p className="text-xs font-semibold text-gray-800">{displayName}</p>
                            <p className="text-[10px] text-gray-500">{displayRole}</p>
                        </div>
                        <button 
                            onClick={() => { setIsOpen(false); router.push('/master/auth/users'); }}
                            className="w-full flex items-center gap-2 px-4 py-2 text-xs text-gray-700 hover:bg-gray-50 transition-colors"
                        >
                            <User size={14} /> Profil Akun
                        </button>
                        <button 
                            onClick={() => { setIsOpen(false); router.push('/master/auth/roles'); }}
                            className="w-full flex items-center gap-2 px-4 py-2 text-xs text-gray-700 hover:bg-gray-50 transition-colors"
                        >
                            <Shield size={14} /> Kelompok Hak Akses
                        </button>
                        <button 
                            onClick={() => { setIsOpen(false); router.push('/master/auth/menus'); }}
                            className="w-full flex items-center gap-2 px-4 py-2 text-xs text-gray-700 hover:bg-gray-50 transition-colors"
                        >
                            <Settings size={14} /> Pengaturan Menu Dinamis
                        </button>
                        <hr className="my-1 border-gray-100" />
                        <button
                            onClick={() => {
                                logout();
                                router.push('/login');
                            }}
                            className="w-full flex items-center gap-2 px-4 py-2 text-xs text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                        >
                            <LogOut size={14} /> Keluar (Logout)
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}
