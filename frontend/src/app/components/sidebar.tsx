"use client";
import React, { useState, useEffect } from 'react';
import * as LucideIcons from 'lucide-react';
import { useRouter, usePathname } from 'next/navigation';
import { menu } from '@/data/menu';
import { MenuItem } from '@/types';
import { useAppStore } from '@/lib/api';

// Helper mengecek apakah route sedang aktif
const isPathActive = (item: MenuItem, pathname: string): boolean => {
    if (item.url && item.url === pathname) return true;
    if (item.children && item.children.length > 0) {
        return item.children.some(child => isPathActive(child, pathname));
    }
    return false;
};

// Item Menu Utama dengan styling persis seperti referensi
const MenuItemRow = ({ 
    item, 
    level = 0,
    activeParent = false,
}: { 
    item: MenuItem; 
    level?: number;
    activeParent?: boolean;
}) => {
    const router = useRouter();
    const pathname = usePathname();
    const hasChildren = (item.children ?? []).length > 0;
    const isDirectActive = item.url ? pathname === item.url : false;
    const isChildActive = hasChildren && (item.children ?? []).some(child => isPathActive(child, pathname));
    
    // Otomatis buka jika submenu aktif
    const [isOpen, setIsOpen] = useState(isChildActive);

    useEffect(() => {
        if (isChildActive) {
            setIsOpen(true);
        }
    }, [pathname, isChildActive]);

    // Pemilihan Icon (Mendukung nama icon langsung dari database MySQL maupun Lucide)
    const getIconComponent = (iconName?: string) => {
        if (!iconName) return LucideIcons.Folder;
        const name = iconName.toLowerCase().trim();
        if (name === 'home' || name === 'layoutdashboard' || name === 'layoutgrid') return LucideIcons.LayoutGrid;
        if (name === 'filetext' || name === 'package' || name === 'list' || name === 'done' || name === 'check') return LucideIcons.Package;
        if (name === 'newspaper') return LucideIcons.Newspaper;
        if (name === 'barchart3' || name === 'graduationcap' || name === 'description') return LucideIcons.FileSpreadsheet;
        if (name === 'settings') return LucideIcons.Settings;
        if (name === 'account_circle' || name === 'person' || name === 'people') return LucideIcons.UserCheck;
        if (name === 'print') return LucideIcons.Printer;
        if (name === 'spatial_tracking' || name === 'tracking') return LucideIcons.Compass;
        if (name === 'business') return LucideIcons.Building;
        return (LucideIcons[iconName as keyof typeof LucideIcons] || LucideIcons.Circle) as React.ElementType;
    };

    const DynamicIcon = getIconComponent(item.icon);

    const handleClick = () => {
        if (hasChildren) {
            setIsOpen(!isOpen);
        } else if (item.url) {
            router.push(item.url);
        }
    };

    // Submenu item (level > 0: tampilan minimalis teks tanpa ikon dengan garis panduan vertikal)
    if (level > 0) {
        return (
            <li className="list-none">
                <div
                    onClick={handleClick}
                    className={`py-1.5 text-sm transition-colors cursor-pointer select-none ${
                        isDirectActive
                            ? 'text-blue-600 font-semibold'
                            : 'text-gray-700 hover:text-blue-600 font-medium'
                    }`}
                >
                    <span className="truncate block">{item.title}</span>
                </div>
            </li>
        );
    }

    // Top Level Menu (Level 0)
    const isRowHighlighted = isDirectActive || isChildActive;

    return (
        <li className="list-none relative my-0.5">
            {/* Indikator Garis Biru Vertikal di sisi paling kiri saat aktif */}
            {isDirectActive && (
                <span className="absolute -left-3 top-1.5 bottom-1.5 w-1 bg-blue-600 rounded-r-md transition-all" />
            )}

            <div
                onClick={handleClick}
                className={`group flex items-center justify-between px-2.5 py-2 rounded-lg text-sm transition-all cursor-pointer select-none ${
                    isRowHighlighted
                        ? 'text-blue-600 font-semibold'
                        : 'text-gray-700 hover:text-gray-900 hover:bg-gray-200/50 font-medium'
                }`}
            >
                {/* Bagian Kiri: Ikon + Label */}
                <div className="flex items-center gap-3 min-w-0">
                    <DynamicIcon
                        size={19}
                        strokeWidth={isRowHighlighted ? 2.2 : 1.8}
                        className={`shrink-0 transition-colors ${
                            isRowHighlighted ? 'text-blue-600' : 'text-gray-600 group-hover:text-gray-900'
                        }`}
                    />
                    <span className="truncate text-[13.5px]">{item.title}</span>
                </div>

                {/* Bagian Kanan: Badge Angka & Chevron */}
                <div className="flex items-center gap-1.5 shrink-0">
                    {/* Badge / Counter */}
                    {item.badge && (
                        isOpen && hasChildren ? (
                            // Badge pill biru terang saat expanded seperti 'Orders 734' pada referensi
                            <span className="text-[11px] px-2 py-0.5 rounded-full font-semibold bg-blue-100 text-blue-600">
                                {item.badge}
                            </span>
                        ) : (
                            // Angka abu-abu tipis saat collapsed seperti 'Quotas 53', 'Offers 431'
                            <span className="text-xs font-medium text-gray-400">
                                {item.badge}
                            </span>
                        )
                    )}

                    {/* Chevron Arrow */}
                    {hasChildren && (
                        <span className={`transition-transform duration-200 ${
                            isRowHighlighted ? 'text-blue-600' : 'text-gray-400'
                        }`}>
                            {isOpen ? (
                                <LucideIcons.ChevronDown size={15} strokeWidth={2} />
                            ) : (
                                <LucideIcons.ChevronRight size={15} strokeWidth={2} />
                            )}
                        </span>
                    )}
                </div>
            </div>

            {/* Submenu Accordion dengan Garis Panduan Vertikal di sisi kiri */}
            {hasChildren && isOpen && (
                <div className="ml-5 pl-4 border-l border-gray-200/90 my-1">
                    <ul className="flex flex-col gap-0.5">
                        {item.children?.map((child: MenuItem) => (
                            <MenuItemRow key={child.id || child.title} item={child} level={level + 1} />
                        ))}
                    </ul>
                </div>
            )}
        </li>
    );
};

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
    const router = useRouter();
    const pathname = usePathname();
    const user = useAppStore((state) => state.user);
    const logout = useAppStore((state) => state.logout);
    const checkAuth = useAppStore((state) => state.checkAuth);
    const list_menu = useAppStore((state) => state.list_menu);
    const isMenuLoading = useAppStore((state) => state.isMenuLoading);
    const menuSource = useAppStore((state) => state.menuSource);
    const fetchSidebarMenu = useAppStore((state) => state.fetchSidebarMenu);
    const setSimulatedRole = useAppStore((state) => state.setSimulatedRole);

    // State pencarian menu di sidebar
    const [searchQuery, setSearchQuery] = useState('');
    const [showAccountMenu, setShowAccountMenu] = useState(false);

    // Cek otorisasi dan sinkronisasi menu dinamis
    useEffect(() => {
        checkAuth();
        fetchSidebarMenu(user?.menu_klp);
    }, [checkAuth, fetchSidebarMenu, user?.menu_klp]);

    const handleLogout = () => {
        logout();
        router.push('/login');
    };

    // Pemetaan nama role resmi
    const currentMenuKlp = String(user?.menu_klp || '1');
    const roleLabels: Record<string, string> = {
        '1': 'Administrator',
        '2': 'Verifikator AK-1',
        '3': 'Kepala Dinas',
        '4': 'Masyarakat (Pendaftar)',
        '5': 'Perusahaan Kemitraan',
    };

    const userRole = (user?.menu_klp === '1' || user?.menu_klp === 1)
        ? 'Superadmin'
        : (user?.menu_klp === '2' || user?.menu_klp === 2)
        ? 'Verifikator'
        : (user?.menu_klp === '3' || user?.menu_klp === 3)
        ? 'Kepala Dinas'
        : (user?.menu_klp === '4' || user?.menu_klp === 4)
        ? 'Masyarakat'
        : 'Superadmin';

    const displayName = user?.nama || user?.name || user?.username || 'Petugas AK-1';
    const displayRole = roleLabels[currentMenuKlp] || 'Administrator';

    // Filter menu berdasarkan role
    const filterMenuByRole = (items: MenuItem[], role: string): MenuItem[] => {
        return items
            .filter(item => !item.roles || item.roles.includes(role))
            .map(item => {
                if (item.children && item.children.length > 0) {
                    const filteredChildren = filterMenuByRole(item.children, role);
                    return { ...item, children: filteredChildren };
                }
                return item;
            })
            .filter(item => !(!item.url && item.children && item.children.length === 0));
    };

    // Ambil daftar menu dari API atau fallback role
    const rawMenuList: MenuItem[] = (list_menu && list_menu.length > 0)
        ? list_menu
        : filterMenuByRole(menu, userRole);

    // Filter pencarian jika user mengetik di search bar
    const searchFilter = (items: MenuItem[], query: string): MenuItem[] => {
        if (!query.trim()) return items;
        const q = query.toLowerCase();
        return items.filter(item => {
            const matchesTitle = item.title.toLowerCase().includes(q);
            const matchesChildren = item.children?.some(c => c.title.toLowerCase().includes(q));
            return matchesTitle || matchesChildren;
        }).map(item => {
            if (item.children) {
                return {
                    ...item,
                    children: item.children.filter(c => c.title.toLowerCase().includes(q) || item.title.toLowerCase().includes(q))
                };
            }
            return item;
        });
    };

    // Menu Utama
    const mainMenuItems = searchFilter(
        rawMenuList.filter(m => !['Data Master', 'Authentication', 'Pengaturan'].includes(m.title)),
        searchQuery
    );

    // Settings & Support Menus
    const settingsMenuItems = searchFilter(
        rawMenuList.filter(m => ['Data Master', 'Authentication', 'Pengaturan'].includes(m.title)),
        searchQuery
    );

    return (
        <div>
            {/* Overlay Mobile */}
            {isOpen && (
                <div
                    className='fixed inset-0 bg-black/40 backdrop-blur-[2px] z-40 md:hidden transition-opacity'
                    onClick={onClose}
                />
            )}

            <aside className={`
                fixed inset-y-0 left-0 z-50 w-64 bg-[#F8F9FA] border-r border-gray-200/80 flex flex-col 
                transition-transform duration-300 ease-in-out font-sans select-none
                ${isOpen ? 'translate-x-0' : '-translate-x-full'}
            `}>
                {/* 1. Header: Logo Geometric & Brand */}
                <div className="pt-5 px-4 pb-2 flex items-center justify-between">
                    <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => router.push('/dashboard')}>
                        {/* Logo Stylized Modern (Mirip gambar referensi) */}
                        <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-white shadow-sm">
                            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                                <path d="M4 4h6v16H4V4zm10 0h6v8h-6V4zm0 10h6v6h-6v-6z" />
                            </svg>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xs font-bold tracking-tight text-gray-900 leading-none">
                                SI-AK1
                            </span>
                            <span className="text-[10px] text-gray-400 font-medium leading-tight">
                                Konsel
                            </span>
                        </div>
                    </div>
                </div>

                {/* 3. Navigation Menu Area */}
                <div className="flex-1 px-3.5 overflow-y-auto space-y-5 scrollbar-thin scrollbar-thumb-gray-200">
                    
                    {/* SECTION: Main Menu */}
                    <div>
                        <div className="px-2 mb-1.5 text-[11px] font-medium text-gray-400">
                            Main menu
                        </div>

                        {isMenuLoading ? (
                            <div className="space-y-2 py-1 px-2">
                                {[1, 2, 3, 4].map(idx => (
                                    <div key={idx} className="h-8 bg-gray-200/70 rounded-lg animate-pulse" />
                                ))}
                            </div>
                        ) : (
                            <ul className="space-y-0.5">
                                {mainMenuItems.map(item => (
                                    <MenuItemRow key={item.id || item.title} item={item} />
                                ))}
                            </ul>
                        )}
                    </div>

                    {/* SECTION: Settings and Support */}
                    <div>
                        <div className="px-2 mb-1.5 text-[11px] font-medium text-gray-400">
                            Settings and Support
                        </div>

                        <ul className="space-y-0.5">
                            {/* Data Master / Pengaturan jika user memiliki hak */}
                            {settingsMenuItems.map(item => (
                                <MenuItemRow key={item.id || item.title} item={item} />
                            ))}
                        </ul>
                    </div>

                </div>

                {/* 4. Bottom Section: Account */}
                <div className="p-3.5 border-t border-gray-200/70 bg-[#F8F9FA] relative">
                    <div className="px-2 mb-2 text-[11px] font-medium text-gray-400">
                        Account
                    </div>

                    <div 
                        onClick={() => setShowAccountMenu(!showAccountMenu)}
                        className="flex items-center gap-3 p-1.5 rounded-xl hover:bg-gray-200/60 transition-colors cursor-pointer"
                    >
                        {/* Avatar dengan Green Online Indicator Dot */}
                        <div className="relative shrink-0">
                            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-amber-200 to-amber-500 overflow-hidden flex items-center justify-center border border-white shadow-sm">
                                <img
                                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&auto=format&fit=crop&crop=face"
                                    alt="Avatar"
                                    className="w-full h-full object-cover"
                                    onError={(e) => {
                                        // Fallback icon jika gambar offline
                                        (e.target as HTMLElement).style.display = 'none';
                                    }}
                                />
                                <LucideIcons.User size={18} className="text-amber-800" />
                            </div>
                            {/* Online Dot Hijau */}
                            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 border-2 border-[#F8F9FA] rounded-full" />
                        </div>

                        {/* Nama & Role */}
                        <div className="min-w-0 flex-1">
                            <div className="text-[13px] font-semibold text-gray-900 truncate leading-tight">
                                {displayName}
                            </div>
                            <div className="text-[11px] text-gray-400 truncate leading-tight mt-0.5">
                                {displayRole}
                            </div>
                        </div>

                        <LucideIcons.ChevronUp size={14} className={`text-gray-400 transition-transform ${showAccountMenu ? 'rotate-180' : ''}`} />
                    </div>

                    {/* Popover / Menu Dropdown Akun */}
                    {showAccountMenu && (
                        <div className="absolute bottom-16 left-3.5 right-3.5 bg-white rounded-xl shadow-lg border border-gray-100 p-2 z-50 text-xs">
                            <div className="px-2 py-1.5 border-b border-gray-100 mb-1">
                                <div className="font-semibold text-gray-800">{displayName}</div>
                                <div className="text-[10px] text-gray-400">{user?.username || 'user@konsel'}</div>
                            </div>

                            {/* Tombol Logout */}
                            <button
                                onClick={handleLogout}
                                className="w-full mt-1.5 flex items-center gap-2 px-2 py-1.5 rounded-lg text-red-600 hover:bg-red-50 font-medium transition-colors cursor-pointer text-left"
                            >
                                <LucideIcons.LogOut size={13} />
                                <span>Keluar Sistem</span>
                            </button>
                        </div>
                    )}
                </div>
            </aside>
        </div>
    );
}
