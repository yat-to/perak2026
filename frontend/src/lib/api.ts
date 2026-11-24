/**
 * Konversi State Management Vuex (Vue.js + Quasar) ke Next.js (React + Zustand + React Hot Toast)
 * Terhubung langsung ke Backend API PERAK Konawe Selatan (Express MySQL)
 * 
 * Base URL: http://localhost:5043/ (atau https://serverperak.konaweselatankab.go.id/)
 * Auth Header: "Authorization: kikensbatara <token>"
 */

import { create } from "zustand";
import toast from "react-hot-toast";
import { MenuItem } from "@/types";
import { dynamicMenuList } from "@/data/ak1Data";

// Base URL Backend API Perak Konawe Selatan
export const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5043/";
// export const BASE_URL = "https://serverperak.konaweselatankab.go.id/";

// Helper replaceStr (seperti pada library umum.js di Vue)
export const replaceStr = (data: string): string => {
  return data.toString().replace(/\/|-| |@/g, "_X_");
};

// Helper konversi Array Menu ke Object Akses (seperti ArrToObj di Vue)
export const arrToObjAkses = (data: any[]): Record<string, any> => {
  return data.reduce((acc: Record<string, any>, cur: any) => {
    if (cur.route) {
      const perms = {
        readx: Boolean(cur.readx),
        updatex: Boolean(cur.updatex),
        deletex: Boolean(cur.deletex),
        addx: Boolean(cur.addx),
      };
      acc[replaceStr(cur.route)] = perms;
      acc[cur.route] = perms;
    }
    return acc;
  }, {});
};

// Daftar Lengkap Endpoints API
export const ENDPOINTS = {
  URL_APP: BASE_URL,
  LOGIN_URL: `${BASE_URL}auth/login`,
  SIGNUP_URL: `${BASE_URL}auth/signup`,
  SIGNUPXXX_URL: `${BASE_URL}auth/signupxxx`,

  checkAuth: `${BASE_URL}api/v1/checkAuth/`,
  URL_DM_REGISTER: `${BASE_URL}api/v1/dm_registrasi/`,
  URL_DM_MENU: `${BASE_URL}api/v1/dm_menuList/`,
  URL_DM_KLP_USERS: `${BASE_URL}api/v1/dm_kelompokUsers/`,
  URL_DM_STATUS_PERKAWINAN: `${BASE_URL}api/v1/dm_perkawinan/`,
  URL_DM_AGAMA: `${BASE_URL}api/v1/dm_agama/`,
  URL_DM_BAHASA_ASING: `${BASE_URL}api/v1/dm_bahasa_asing/`,
  URL_DM_BESARAN_UPAH: `${BASE_URL}api/v1/dm_master_besaran_upah/`,
  URL_DM_PENDIDIKAN: `${BASE_URL}api/v1/dm_master_pendidikan/`,
  URL_DM_JURUSAN: `${BASE_URL}api/v1/dm_master_jurusan/`,
  URL_DM_KETERAMPILAN: `${BASE_URL}api/v1/dm_master_keterampilan/`,
  URL_DM_BIDANG: `${BASE_URL}api/v1/master_bidang/`,
  URL_DM_KECAMATAN: `${BASE_URL}api/v1/m_kecamatan/`,
  URL_DM_DES_KEL: `${BASE_URL}api/v1/m_des_kel/`,
  URL_BIO_KETERANGAN_UMUM: `${BASE_URL}api/v1/keterangan_umum/`,
  URL_BIO_PENDIDIKAN_FORMAL: `${BASE_URL}api/v1/pendidikan_formal/`,
  URL_BIO_PENGALAMAN_KERJA: `${BASE_URL}api/v1/pengalaman_kerja/`,
  URL_BIO_BAHASA_ASING: `${BASE_URL}api/v1/bahasa_asing/`,
  URL_BIO_KETERAMPILAN: `${BASE_URL}api/v1/keterampilan/`,
  URL_BIO_JABATAN: `${BASE_URL}api/v1/jabatan/`,
  URL_BIO_LAMPIRAN: `${BASE_URL}api/v1/lampiran_biodata/`,
  URL_VERIFIKASI: `${BASE_URL}api/v1/verifikasi/`,
  URL_LAPORAN: `${BASE_URL}api/v1/laporan/`,
  URL_CETAK_KARTU: `${BASE_URL}api/v1/cetak_kartu/`,
  URL_DASHBOARD: `${BASE_URL}api/v1/dashboard/`,
  URL_PROFIL: `${BASE_URL}api/v1/profil/`,
  URL_LOKER: `${BASE_URL}api/v1/loker/`,
  URL_TRACKING_PENDAFTAR: `${BASE_URL}api/v1/tracking_pendaftar/`,
  URL_WA: `${BASE_URL}api/v1/routerWa/`,
  URL_BERITA: `${BASE_URL}api/v1/berita/`,
  URL_UNIT_KERJA: `${BASE_URL}api/v1/unit_kerja/`,
  
  URL_MasterKategoriLokasi: `${BASE_URL}api/v1/master_kategori_lokasi/`,
  URL_apelJenis: `${BASE_URL}api/v1/apel_jenis/`,
};

// Helper untuk token & authorization header
export const getAuthToken = (): string => {
  if (typeof window !== "undefined") {
    return localStorage.getItem("token") || "";
  }
  return "";
};

export const getAuthProfile = (): any | null => {
  if (typeof window !== "undefined") {
    try {
      const raw = localStorage.getItem("profile");
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }
  return null;
};

export const getAuthHeader = () => {
  const token = getAuthToken();
  return {
    "Content-Type": "application/json",
    Authorization: `kikensbatara ${token}`,
  };
};

// Helper pemanggilan fetch dengan auth otomatis
export async function apiFetch<T = any>(url: string, options: RequestInit = {}): Promise<T> {
  const headers = {
    ...getAuthHeader(),
    ...(options.headers || {}),
  };

  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || errorData.detail || `Permintaan gagal status ${response.status}`);
  }

  return response.json();
}

// Fungsi Otentikasi Login langsung ke backend
export async function loginUser(username: string, password: string): Promise<{
  success: boolean;
  token?: string;
  profile?: any;
  message?: string;
}> {
  try {
    const res = await fetch(ENDPOINTS.LOGIN_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username: username.trim(),
        password: password,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || data.detail || "Gagal Login. Periksa kembali username dan password Anda.");
    }

    if (typeof window !== "undefined") {
      localStorage.setItem("token", data.token);
      localStorage.setItem("profile", JSON.stringify(data.profile));
    }

    return {
      success: true,
      token: data.token,
      profile: data.profile,
    };
  } catch (err: any) {
    return {
      success: false,
      message: err.message || "Terjadi kesalahan saat menghubungi server",
    };
  }
}

// Fungsi Logout
export function logoutUser(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem("token");
    localStorage.removeItem("profile");
  }
}

// Helper Notifikasi (Pengganti Quasar Notify)
export const shoWNotify = (
  message: string,
  type: "positive" | "negative" | "warning" | "info" | string = "positive",
  icon?: string
) => {
  if (type === "positive" || type === "green" || type === "success") {
    toast.success(message, { position: "top-right" });
  } else if (type === "negative" || type === "red" || type === "error") {
    toast.error(message, { position: "top-right" });
  } else {
    toast(message, { position: "top-right", icon: icon || "ℹ️" });
  }
};

// Interface State Store
export interface AppState {
  // Auth state
  token: string | null;
  profile: any | null;
  user: any | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;

  // 1. Coordinat (Konawe Selatan)
  coordinat: {
    lat: number;
    lng: number;
  };

  // 2. Button Permissions
  btn: {
    add: boolean;
    edit: boolean;
    remove: boolean;
  };

  // 3. URLs
  url: typeof ENDPOINTS;

  // 4. Data Master & Bio Lists
  list_contoh_autocomplete: any[];
  list_status_perkawinan: any[];
  list_agama: any[];
  list_bahasa: any[];
  list_kecamatan: any[];
  list_des_kel: any[];
  list_upah: any[];
  list_pendidikan: any[];
  list_jurusan: any[];
  list_keterampilan: any[];
  list_bidang: any[];
  list_MasterKategoriLokasi?: any[];
  list_ApleJenis?: any[];
  list_kategori?: any[];
  jml_data?: number;

  // 5. Menu & Akses
  list_menu: MenuItem[] | null;
  aksesMenu: Record<string, any>;
  isMenuLoading: boolean;
  menuSource: 'api' | 'fallback';

  // 6. Pagination, Filter & Loading Status
  page_first: number;
  page_last: number;
  cari_value: string;
  cek_load_data: boolean;
  isLoading: boolean;
  unit_kerja?: string;

  // 7. Master Constants
  type: Array<{ id: number; uraian: string }>;
  tahun: Array<{ id: number }>;

  // Actions / Mutations
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  checkAuth: () => Promise<boolean>;
  clearError: () => void;
  setCariValue: (val: string) => void;
  setPageFirst: (page: number) => void;
  shoWLoading: (message?: string) => void;
  hideLoading: () => void;
  shoWNotify: (message: string, color?: string, icon?: string) => void;
  getStorage: () => void;
  fetchSidebarMenu: (menuKlpId?: string | number) => Promise<MenuItem[]>;
  setSimulatedRole: (menuKlp: string | number) => void;
  listJeniskategorilokasi: () => Promise<void>;
  listApelJenis: () => Promise<void>;
  fetchMasterData: (endpointUrl: string, stateKey: keyof AppState) => Promise<void>;
  fetchKategori: (page?: number, search?: string) => Promise<number | void>;
  addKategori: (payload: { uraian: string }) => Promise<boolean>;
  editKategori: (id: string | number, payload: { uraian: string }) => Promise<boolean>;
  deleteKategori: (id: string | number) => Promise<boolean>;
}

// Store Zustand (Pengganti new Vuex.Store)
export const useAppStore = create<AppState>((set, get) => {
  const initialToken = typeof window !== "undefined" ? localStorage.getItem("token") : null;
  const initialProfile = typeof window !== "undefined" ? getAuthProfile() : null;
  const initialUser = initialProfile?.profile || initialProfile || null;

  return {
    // Auth State
    token: initialToken,
    profile: initialProfile,
    user: initialUser,
    isAuthenticated: !!initialToken,
    loading: false,
    error: null,

    coordinat: {
      lat: -4.034694,
      lng: 122.484263,
    },

    btn: {
      add: true,
      edit: true,
      remove: true,
    },

    url: ENDPOINTS,

    list_contoh_autocomplete: [],
    list_status_perkawinan: [],
    list_agama: [],
    list_bahasa: [],
    list_kecamatan: [],
    list_des_kel: [],
    list_upah: [],
    list_pendidikan: [],
    list_jurusan: [],
    list_keterampilan: [],
    list_bidang: [],
    list_MasterKategoriLokasi: [],
    list_ApleJenis: [],
    list_kategori: [],
    jml_data: 0,

    list_menu: null,
    aksesMenu: {},
    isMenuLoading: false,
    menuSource: "fallback",

    page_first: 1,
    page_last: 0,
    cari_value: "",
    cek_load_data: true,
    isLoading: false,
    unit_kerja: initialProfile?.profile?.unit_kerja || undefined,

    type: [
      { id: 0, uraian: "Single Menu" },
      { id: 1, uraian: "Multy Menu" },
    ],

    tahun: [
      { id: 2023 },
      { id: 2024 },
      { id: 2025 },
      { id: 2026 },
    ],

    // Auth Actions
    login: async (username: string, password: string): Promise<boolean> => {
      set({ loading: true, error: null, isLoading: true });
      try {
        const result = await loginUser(username, password);

        if (!result.success) {
          set({
            loading: false,
            isLoading: false,
            error: result.message || "Login gagal",
          });
          shoWNotify(result.message || "Login gagal", "negative");
          return false;
        }

        set({
          token: result.token || null,
          profile: result.profile,
          user: result.profile?.profile || null,
          isAuthenticated: true,
          loading: false,
          isLoading: false,
          error: null,
        });

        // Muat menu dinamis secara otomatis berdasarkan hak akses
        get().fetchSidebarMenu(result.profile?.profile?.menu_klp);

        shoWNotify("Login Berhasil! Selamat Datang.", "positive");
        return true;
      } catch (err: any) {
        const errorMsg = err.message || "Terjadi kesalahan saat login";
        set({
          loading: false,
          isLoading: false,
          error: errorMsg,
        });
        shoWNotify(errorMsg, "negative");
        return false;
      }
    },

    logout: () => {
      logoutUser();
      set({
        token: null,
        profile: null,
        user: null,
        isAuthenticated: false,
        error: null,
      });
      shoWNotify("Anda telah berhasil keluar.", "info");
    },

    checkAuth: async (): Promise<boolean> => {
      try {
        const token = get().token || (typeof window !== "undefined" ? localStorage.getItem("token") : null);
        if (!token) return false;

        const res = await fetch(get().url.checkAuth, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `kikensbatara ${token}`,
          },
        });

        if (!res.ok) return false;

        const data = await res.json();
        // Hanya logout jika pesan respon backend meminta login ulang (seperti pada Vue Quasar checkOtorisasi)
        if (data && data.message === "SSILAHKAN LOGIN DULU..!!!") {
          get().logout();
          return false;
        }

        set({ isAuthenticated: true });
        return true;
      } catch (err) {
        // Jangan panggil logout saat server offline atau network timeout agar sesi lokal tidak hilang
        console.warn("checkAuth: Tidak dapat menghubungi server backend:", err);
        return false;
      }
    },

    clearError: () => set({ error: null }),

    // State Mutators
    setCariValue: (cari_value) => set({ cari_value }),
    setPageFirst: (page_first) => set({ page_first }),

    shoWLoading: (_message?: string) => {
      set({ isLoading: true, loading: true });
    },

    hideLoading: () => {
      set({ isLoading: false, loading: false });
    },

    shoWNotify: (message: string, color = "positive", icon?: string) => {
      shoWNotify(message, color, icon);
    },

    getStorage: () => {
      const prof = getAuthProfile();
      if (prof) {
        const userData = prof.profile || prof;
        set({
          profile: prof,
          user: userData,
          unit_kerja: userData?.unit_kerja,
        });
        if (userData?.menu_klp) {
          get().fetchSidebarMenu(userData.menu_klp);
        }
      }
    },

    // Memuat Menu Sidebar secara Dinamis langsung dari Backend API (dm_kelompokUsers/listSidebar)
    fetchSidebarMenu: async (menuKlpId?: string | number): Promise<MenuItem[]> => {
      set({ isMenuLoading: true });
      const currentToken = get().token || (typeof window !== "undefined" ? localStorage.getItem("token") : null);
      const currentUser = get().user || (typeof window !== "undefined" ? getAuthProfile()?.profile || getAuthProfile() : null);

      const targetKlp = menuKlpId !== undefined && menuKlpId !== null && menuKlpId !== "" 
        ? menuKlpId 
        : (currentUser?.menu_klp ?? 1);

      const roleStr = (targetKlp === "1" || targetKlp === 1)
        ? "Superadmin"
        : (targetKlp === "2" || targetKlp === 2)
        ? "Verifikator"
        : (targetKlp === "3" || targetKlp === 3)
        ? "Kepala Dinas"
        : (targetKlp === "4" || targetKlp === 4)
        ? "Masyarakat"
        : "Superadmin";

      // Fallback builder berbasis role jika API tidak tersambung atau response kosong
      const buildFallback = (role: string): MenuItem[] => {
        const filterRecursive = (items: MenuItem[]): MenuItem[] => {
          return items
            .filter((item) => !item.roles || item.roles.includes(role))
            .map((item) => {
              if (item.children && item.children.length > 0) {
                return { ...item, children: filterRecursive(item.children) };
              }
              return item;
            })
            .filter((item) => Boolean(item.url) || (Boolean(item.children) && item.children!.length > 0));
        };
        return filterRecursive(dynamicMenuList);
      };

      try {
        if (!currentToken) {
          const fallback = buildFallback(roleStr);
          set({ list_menu: fallback, isMenuLoading: false, menuSource: "fallback" });
          return fallback;
        }

        const res = await fetch(`${ENDPOINTS.URL_DM_KLP_USERS}listSidebar`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `kikensbatara ${currentToken}`,
          },
          body: JSON.stringify({
            side_bar: true,
            menu_klp_id: targetKlp,
          }),
        });

        if (!res.ok) {
          throw new Error(`API menu status ${res.status}`);
        }

        const rawData = await res.json();

        if (Array.isArray(rawData) && rawData.length > 0) {
          // Recursive parser dari API response ke format standar MenuItem
          const parseItems = (items: any[]): MenuItem[] => {
            return items.map((it) => {
              const route = it.type === 0 ? (it.route || "") : "";
              const children = it.subItem && it.subItem.length > 0 ? parseItems(it.subItem) : undefined;
              let title = it.title || "Menu";
              if (title === "Homex") title = "Beranda";

              return {
                id: String(it.id),
                title: title,
                url: route,
                icon: it.icon || "",
                children: children,
                order: it.urutan ?? 0,
                isActive: true,
              };
            });
          };

          // Flatten semua items untuk ekstrak permission akses (readx, addx, updatex, deletex)
          const flattenList: any[] = [];
          const collectFlat = (items: any[]) => {
            items.forEach((it) => {
              flattenList.push(it);
              if (it.subItem && it.subItem.length > 0) {
                collectFlat(it.subItem);
              }
            });
          };
          collectFlat(rawData);

          const aksesObj = arrToObjAkses(flattenList);
          const parsedMenu = parseItems(rawData);

          set({
            list_menu: parsedMenu,
            aksesMenu: aksesObj,
            isMenuLoading: false,
            menuSource: "api",
          });
          return parsedMenu;
        } else {
          const fallback = buildFallback(roleStr);
          set({ list_menu: fallback, isMenuLoading: false, menuSource: "fallback" });
          return fallback;
        }
      } catch (err) {
        console.warn("API menu backend belum terhubung, beralih ke Fallback Role Dinamis:", err);
        const fallback = buildFallback(roleStr);
        set({
          list_menu: fallback,
          isMenuLoading: false,
          menuSource: "fallback",
        });
        return fallback;
      }
    },

    setSimulatedRole: (menuKlp: string | number) => {
      const currentProfile = get().profile || { profile: {} };
      const updatedUser = { ...(get().user || {}), menu_klp: String(menuKlp) };
      set({
        user: updatedUser,
        profile: { ...currentProfile, profile: updatedUser },
      });
      if (typeof window !== "undefined") {
        localStorage.setItem("profile", JSON.stringify({ ...currentProfile, profile: updatedUser }));
      }
      get().fetchSidebarMenu(menuKlp);
    },

    listJeniskategorilokasi: async () => {
      try {
        const data = await apiFetch(get().url.URL_MasterKategoriLokasi);
        set({ list_MasterKategoriLokasi: data });
      } catch (err: any) {
        console.error("Error listJeniskategorilokasi:", err);
        shoWNotify(err.message || "Gagal mengambil kategori lokasi", "negative");
      }
    },

    listApelJenis: async () => {
      try {
        const data = await apiFetch(get().url.URL_apelJenis);
        set({ list_ApleJenis: data });
      } catch (err: any) {
        console.error("Error listApelJenis:", err);
        shoWNotify(err.message || "Gagal mengambil apel jenis", "negative");
      }
    },

    fetchMasterData: async (endpointUrl: string, stateKey: keyof AppState) => {
      set({ isLoading: true });
      try {
        const data = await apiFetch(endpointUrl);
        set({ [stateKey]: data, isLoading: false } as any);
      } catch (err: any) {
        set({ isLoading: false });
        shoWNotify(err.message || "Gagal mengambil data", "negative");
      }
    },

    fetchKategori: async () => 0,
    addKategori: async () => true,
    editKategori: async () => true,
    deleteKategori: async () => true,
  };
});

// Alias useAuthStore agar kompatibel
export const useAuthStore = useAppStore;

// Export default agar kompatibel
export default useAppStore;
