export interface MenuItem {
    id?: string;
    title: string;
    url?: string;
    icon?: string;
    badge?: string | number;
    badgeColor?: string;
    children?: MenuItem[];
    roles?: string[];
    isActive?: boolean;
    order?: number;
}

export interface RiwayatPendidikan {
    id: string;
    tingkat: string; // SD, SMP, SMA/SMK, D3, S1, S2
    namaInstitusi: string;
    jurusan: string;
    tahunMasuk: string;
    tahunLulus: string;
    nilaiIpk: string;
}

export interface RiwayatBahasa {
    id: string;
    bahasa: string;
    tingkatKemampuan: 'Dasar' | 'Menengah' | 'Aktif' | 'Fasih';
    sertifikasi?: string;
}

export interface RiwayatKerja {
    id: string;
    namaPerusahaan: string;
    jabatan: string;
    tahunMulai: string;
    tahunSelesai: string;
    deskripsiTugas: string;
}

export interface RiwayatJabatan {
    id: string;
    namaJabatan: string; // e.g., Staff Administrasi, Operator Mesin, IT Support
    keterampilan: string[]; // e.g., ['Microsoft Office', 'Desain Grafis']
    minatSektor: string; // Pertambangan, Pertanian, Perkantoran, Industri, Jasa
    targetPenempatan: 'Dalam Negeri (Konawe Selatan)' | 'Luar Daerah' | 'Luar Negeri';
}

export interface LampiranDokumen {
    id: string;
    jenis: 'KTP' | 'Ijazah Terakhir' | 'Transkrip Nilai' | 'Pas Foto 3x4' | 'Sertifikat Kompetensi';
    namaFile: string;
    ukuran: string;
    status: 'Valid' | 'Menunggu' | 'Perlu Perbaikan';
    url?: string;
    tglUpload: string;
}

export type StatusPermohonan = 
    | 'Draft' 
    | 'Menunggu Verifikasi' 
    | 'Perlu Perbaikan' 
    | 'Ditolak' 
    | 'Diverifikasi' 
    | 'Siap TTE' 
    | 'Selesai TTE' 
    | 'Kartu Dicetak';

export interface Pelamar {
    id: string;
    noPendaftaran: string;
    nomorAk1?: string;
    nik: string;
    namaLengkap: string;
    tempatLahir: string;
    tanggalLahir: string;
    jenisKelamin: 'Laki-laki' | 'Perempuan';
    agama: string;
    statusPernikahan: 'Belum Kawin' | 'Kawin' | 'Cerai Hidup' | 'Cerai Mati';
    alamat: string;
    kecamatan: string;
    kelurahan: string;
    noHp: string;
    email: string;
    pendidikanTerakhir: string;
    jurusanTerakhir: string;
    status: StatusPermohonan;
    catatanVerifikasi?: string;
    tglDaftar: string;
    tglVerifikasi?: string;
    verifikatorNama?: string;
    tglTte?: string;
    pejabatTte?: string;
    fotoUrl: string;
    riwayatPendidikan: RiwayatPendidikan[];
    riwayatBahasa: RiwayatBahasa[];
    riwayatKerja: RiwayatKerja[];
    riwayatJabatan: RiwayatJabatan[];
    lampiran: LampiranDokumen[];
}

export interface BeritaInformasi {
    id: string;
    judul: string;
    slug: string;
    ringkasan: string;
    konten: string;
    kategori: 'Pengumuman' | 'Panduan AK-1' | 'Info Lowongan' | 'Kegiatan Disnaker';
    penulis: string;
    tanggal: string;
    gambar: string;
    isPinned?: boolean;
}

export interface UserAccount {
    id: string;
    name: string;
    username: string;
    email: string;
    role: 'Masyarakat' | 'Verifikator' | 'Kepala Dinas' | 'Superadmin';
    status: 'Aktif' | 'Nonaktif';
    createdAt: string;
    lastLogin?: string;
}

export interface KelompokUser {
    id: string;
    kode: string;
    namaKelompok: string;
    deskripsi: string;
    jumlahUser: number;
    hakAksesMenu: string[]; // List of Menu IDs allowed
}

// Untuk kompatibilitas backward lama
export interface Kategori {
    id: string;
    uraian: string;
    createdAt: string;
    index: number;
}

export interface MenuData {
    id: string;
    nama_menu: string;
    nama?: string;
    uraian_kategori?: string;
    kategori?: string;
    keterangan?: string;
    harga: number;
    harga_jual?: number;
    stok?: number;
    kategori_id: string;
    kategori_nama: string;
    status: boolean;
    foto: string;
    createdAt: string;
}
