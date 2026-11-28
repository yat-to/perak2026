"use client";

// app/(dashboard)/layout.js
import React, { useState, useEffect } from "react";
import Sidebar from '../components/sidebar';
import Navbar from "../components/navbar";
import { useAppStore } from "@/lib/api";

export default function DashboardLayout({ children }: { children: React.ReactNode; }) {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const getStorage = useAppStore((state) => state.getStorage);

    useEffect(() => {
        getStorage();

        // Mempertahankan preferensi buka/tutup sidebar saat refresh halaman
        const savedState = localStorage.getItem("sidebar_open");
        if (savedState !== null) {
            setSidebarOpen(savedState === "true");
        } else {
            setSidebarOpen(window.innerWidth >= 768);
        }

        const handleResize = () => {
            if (window.innerWidth < 768) {
                setSidebarOpen(false);
            }
        };
        
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [getStorage]);

    const toggleSidebar = () => {
        setSidebarOpen((prev) => {
            const next = !prev;
            if (typeof window !== "undefined") {
                localStorage.setItem("sidebar_open", String(next));
            }
            return next;
        });
    };

    const closeSidebar = () => {
        setSidebarOpen(false);
        if (typeof window !== "undefined") {
            localStorage.setItem("sidebar_open", "false");
        }
    };

    return (
        <div className="flex min-h-screen">
            <Sidebar isOpen={sidebarOpen} onClose={closeSidebar} />
            <div className={`flex flex-col flex-1 bg-stone-100 transition-all duration-300 min-w-0 ${sidebarOpen ? 'md:ml-64' : 'md:ml-0'}`}>
                <Navbar onMenuClick={toggleSidebar} sidebarOpen={sidebarOpen} />
                <main className="p-4 md:p-6 overflow-x-hidden">
                    {children}
                </main>
            </div>
        </div>
    );
}