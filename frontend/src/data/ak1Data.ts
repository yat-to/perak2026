import { Pelamar, BeritaInformasi, UserAccount, KelompokUser, MenuItem } from '@/types';

export const kecamatanKonaweSelatan = [
  'Ranomeeto',
  'Ranomeeto Barat',
  'Konda',
  'Moramo',
  'Moramo Utara',
  'Laeya',
  'Lainea',
  'Kolono',
  'Kolono Timur',
  'Buke',
  'Andoolo',
  'Andoolo Barat',
  'Palangga',
  'Palangga Selatan',
  'Baito',
  'Tinanggea',
  'Lalembuu',
  'Mowila',
  'Landono',
  'Sabulakoa',
  'Angata',
  'Benua',
  'Basala',
  'Wolasi'
];

export const initialPelamarData: Pelamar[] = [
  {
    id: 'PLM-2026-001',
    noPendaftaran: 'REG-KNS-2026-0089',
    nomorAk1: '7405/AK-1/2026/00142',
    nik: '7405011203980001',
    namaLengkap: 'Muh. Fadhil Ramadhan',
    tempatLahir: 'Ranomeeto',
    tanggalLahir: '1998-03-12',
    jenisKelamin: 'Laki-laki',
    agama: 'Islam',
    statusPernikahan: 'Belum Kawin',
    alamat: 'Jl. Poros Bandara Haluoleo No. 45, RT 02 / RW 01',
    kecamatan: 'Ranomeeto',
    kelurahan: 'Ranomeeto',
    noHp: '081245678910',
    email: 'fadhil.ramadhan@gmail.com',
    pendidikanTerakhir: 'S1',
    jurusanTerakhir: 'Teknik Informatika (Universitas Halu Oleo)',
    status: 'Kartu Dicetak',
    catatanVerifikasi: 'Berkas lengkap dan sesuai standar persyaratan AK-1. Siap terbit.',
    tglDaftar: '2026-01-14',
    tglVerifikasi: '2026-01-15',
    verifikatorNama: 'Hasbullah, S.Sos (Verifikator)',
    tglTte: '2026-01-16',
    pejabatTte: 'Drs. H. Aris Mahmud, M.Si (Kadisnakertrans Konsel)',
    fotoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
    riwayatPendidikan: [
      {
        id: 'EDU-1',
        tingkat: 'S1',
        namaInstitusi: 'Universitas Halu Oleo',
        jurusan: 'Teknik Informatika',
        tahunMasuk: '2016',
        tahunLulus: '2020',
        nilaiIpk: '3.72'
      },
      {
        id: 'EDU-2',
        tingkat: 'SMA/SMK',
        namaInstitusi: 'SMAN 1 Ranomeeto',
        jurusan: 'IPA',
        tahunMasuk: '2013',
        tahunLulus: '2016',
        nilaiIpk: '88.5'
      }
    ],
    riwayatBahasa: [
      {
        id: 'BHS-1',
        bahasa: 'Bahasa Inggris',
        tingkatKemampuan: 'Aktif',
        sertifikasi: 'TOEFL Score 520 (Language Center UHO)'
      },
      {
        id: 'BHS-2',
        bahasa: 'Bahasa Indonesia',
        tingkatKemampuan: 'Fasih',
        sertifikasi: 'Bahasa Nasional'
      }
    ],
    riwayatKerja: [
      {
        id: 'KRJ-1',
        namaPerusahaan: 'PT. Virtu Dragon Nickel Industry (VDNI)',
        jabatan: 'IT Support & Network Engineer',
        tahunMulai: '2021',
        tahunSelesai: '2023',
        deskripsiTugas: 'Pemeliharaan jaringan kabel fiber optik, setup workstation karyawan dan troubleshooting server pabrik.'
      }
    ],
    riwayatJabatan: [
      {
        id: 'JBT-1',
        namaJabatan: 'Network Administrator / Programmer',
        keterampilan: ['Cisco Networking', 'Next.js', 'PostgreSQL', 'Hardware Maintenance'],
        minatSektor: 'Industri & Teknologi Informasi',
        targetPenempatan: 'Dalam Negeri (Konawe Selatan)'
      }
    ],
    lampiran: [
      {
        id: 'LMP-1',
        jenis: 'KTP',
        namaFile: 'ktp_muh_fadhil.pdf',
        ukuran: '1.2 MB',
        status: 'Valid',
        tglUpload: '2026-01-14'
      },
      {
        id: 'LMP-2',
        jenis: 'Ijazah Terakhir',
        namaFile: 'ijazah_s1_fadhil.pdf',
        ukuran: '2.4 MB',
        status: 'Valid',
        tglUpload: '2026-01-14'
      },
      {
        id: 'LMP-3',
        jenis: 'Pas Foto 3x4',
        namaFile: 'pasfoto_merah_3x4.jpg',
        ukuran: '450 KB',
        status: 'Valid',
        tglUpload: '2026-01-14'
      },
      {
        id: 'LMP-4',
        jenis: 'Sertifikat Kompetensi',
        namaFile: 'sertifikat_bnsp_network.pdf',
        ukuran: '1.8 MB',
        status: 'Valid',
        tglUpload: '2026-01-14'
      }
    ]
  },
  {
    id: 'PLM-2026-002',
    noPendaftaran: 'REG-KNS-2026-0095',
    nomorAk1: '7405/AK-1/2026/00143',
    nik: '7405024508000003',
    namaLengkap: 'Siti Nurhaliza Indah',
    tempatLahir: 'Konda',
    tanggalLahir: '2000-08-15',
    jenisKelamin: 'Perempuan',
    agama: 'Islam',
    statusPernikahan: 'Belum Kawin',
    alamat: 'Desa Morome, RT 01 / RW 02, Kec. Konda',
    kecamatan: 'Konda',
    kelurahan: 'Morome',
    noHp: '085299887711',
    email: 'sitinurhaliza.kns@yahoo.com',
    pendidikanTerakhir: 'D3',
    jurusanTerakhir: 'Akuntansi (Politeknik Negeri Kendari)',
    status: 'Siap TTE',
    catatanVerifikasi: 'Semua berkas asli terverifikasi cocok. Usulan diteruskan ke Kepala Dinas untuk TTE elektronik.',
    tglDaftar: '2026-01-18',
    tglVerifikasi: '2026-01-19',
    verifikatorNama: 'Hasbullah, S.Sos (Verifikator)',
    pejabatTte: 'Drs. H. Aris Mahmud, M.Si',
    fotoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&auto=format&fit=crop&q=80',
    riwayatPendidikan: [
      {
        id: 'EDU-3',
        tingkat: 'D3',
        namaInstitusi: 'Politeknik Negeri Kendari',
        jurusan: 'Akuntansi Keuangan',
        tahunMasuk: '2019',
        tahunLulus: '2022',
        nilaiIpk: '3.65'
      }
    ],
    riwayatBahasa: [
      {
        id: 'BHS-3',
        bahasa: 'Bahasa Indonesia',
        tingkatKemampuan: 'Fasih'
      },
      {
        id: 'BHS-4',
        bahasa: 'Bahasa Inggris',
        tingkatKemampuan: 'Menengah'
      }
    ],
    riwayatKerja: [
      {
        id: 'KRJ-2',
        namaPerusahaan: 'KSP Bina Usaha Mandiri Konsel',
        jabatan: 'Teller & Administrasi Kas',
        tahunMulai: '2022',
        tahunSelesai: '2024',
        deskripsiTugas: 'Pembukuan harian transaksi simpan pinjam dan rekonsiliasi kas.'
      }
    ],
    riwayatJabatan: [
      {
        id: 'JBT-2',
        namaJabatan: 'Staff Keuangan / Accounting',
        keterampilan: ['MYOB', 'Microsoft Excel Akuntansi', 'Laporan Pajak PPh 21'],
        minatSektor: 'Perbankan & Jasa Keuangan',
        targetPenempatan: 'Dalam Negeri (Konawe Selatan)'
      }
    ],
    lampiran: [
      {
        id: 'LMP-5',
        jenis: 'KTP',
        namaFile: 'ktp_siti_nurhaliza.pdf',
        ukuran: '980 KB',
        status: 'Valid',
        tglUpload: '2026-01-18'
      },
      {
        id: 'LMP-6',
        jenis: 'Ijazah Terakhir',
        namaFile: 'ijazah_d3_akuntansi.pdf',
        ukuran: '1.5 MB',
        status: 'Valid',
        tglUpload: '2026-01-18'
      },
      {
        id: 'LMP-7',
        jenis: 'Pas Foto 3x4',
        namaFile: 'foto_siti_formal.jpg',
        ukuran: '320 KB',
        status: 'Valid',
        tglUpload: '2026-01-18'
      }
    ]
  },
  {
    id: 'PLM-2026-003',
    noPendaftaran: 'REG-KNS-2026-0104',
    nik: '7405032005010002',
    namaLengkap: 'Andi Saputra Pratama',
    tempatLahir: 'Moramo',
    tanggalLahir: '2001-05-20',
    jenisKelamin: 'Laki-laki',
    agama: 'Islam',
    statusPernikahan: 'Belum Kawin',
    alamat: 'Dusun II, Desa Wawatu, Kec. Moramo',
    kecamatan: 'Moramo',
    kelurahan: 'Wawatu',
    noHp: '082188443322',
    email: 'andi.saputra.konsel@gmail.com',
    pendidikanTerakhir: 'SMA/SMK',
    jurusanTerakhir: 'Teknik Kendaraan Ringan (SMKN 2 Konsel)',
    status: 'Menunggu Verifikasi',
    tglDaftar: '2026-01-22',
    fotoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80',
    riwayatPendidikan: [
      {
        id: 'EDU-4',
        tingkat: 'SMA/SMK',
        namaInstitusi: 'SMKN 2 Konawe Selatan',
        jurusan: 'Teknik Kendaraan Ringan Otomotif',
        tahunMasuk: '2018',
        tahunLulus: '2021',
        nilaiIpk: '84.0'
      }
    ],
    riwayatBahasa: [
      {
        id: 'BHS-5',
        bahasa: 'Bahasa Indonesia',
        tingkatKemampuan: 'Fasih'
      }
    ],
    riwayatKerja: [
      {
        id: 'KRJ-3',
        namaPerusahaan: 'Bengkel Mobil Sentosa Moramo',
        jabatan: 'Mekanik Junior',
        tahunMulai: '2021',
        tahunSelesai: '2024',
        deskripsiTugas: 'Servis rutin mesin bensin dan diesel, perbaikan sistem pengereman.'
      }
    ],
    riwayatJabatan: [
      {
        id: 'JBT-3',
        namaJabatan: 'Operator Alat Berat / Mekanik Tambang',
        keterampilan: ['Perawatan Mesin Diesel', 'Pengoperasian Forklift', 'K3 Dasar'],
        minatSektor: 'Pertambangan & Alat Berat',
        targetPenempatan: 'Dalam Negeri (Konawe Selatan)'
      }
    ],
    lampiran: [
      {
        id: 'LMP-8',
        jenis: 'KTP',
        namaFile: 'ktp_andi_saputra.pdf',
        ukuran: '850 KB',
        status: 'Menunggu',
        tglUpload: '2026-01-22'
      },
      {
        id: 'LMP-9',
        jenis: 'Ijazah Terakhir',
        namaFile: 'ijazah_smk2_andi.pdf',
        ukuran: '1.9 MB',
        status: 'Menunggu',
        tglUpload: '2026-01-22'
      },
      {
        id: 'LMP-10',
        jenis: 'Pas Foto 3x4',
        namaFile: 'foto_andi_bg_merah.jpg',
        ukuran: '290 KB',
        status: 'Menunggu',
        tglUpload: '2026-01-22'
      }
    ]
  },
  {
    id: 'PLM-2026-004',
    noPendaftaran: 'REG-KNS-2026-0112',
    nik: '7405041011970004',
    namaLengkap: 'Rahmat Hidayat, S.P.',
    tempatLahir: 'Kolono',
    tanggalLahir: '1997-11-10',
    jenisKelamin: 'Laki-laki',
    agama: 'Islam',
    statusPernikahan: 'Kawin',
    alamat: 'Kelurahan Kolono RT 03 / RW 01',
    kecamatan: 'Kolono',
    kelurahan: 'Kolono',
    noHp: '081355441199',
    email: 'rahmathidayat.sp@gmail.com',
    pendidikanTerakhir: 'S1',
    jurusanTerakhir: 'Agroteknologi (Fakultas Pertanian UHO)',
    status: 'Ditolak',
    catatanVerifikasi: 'Foto KTP buram dan tidak terbaca jelas pada bagian NIK. Lampiran Ijazah terpotong pada legalisir.',
    tglDaftar: '2026-01-10',
    tglVerifikasi: '2026-01-12',
    verifikatorNama: 'Hasbullah, S.Sos (Verifikator)',
    fotoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80',
    riwayatPendidikan: [
      {
        id: 'EDU-5',
        tingkat: 'S1',
        namaInstitusi: 'Universitas Halu Oleo',
        jurusan: 'Agroteknologi / Pertanian',
        tahunMasuk: '2015',
        tahunLulus: '2020',
        nilaiIpk: '3.40'
      }
    ],
    riwayatBahasa: [
      {
        id: 'BHS-6',
        bahasa: 'Bahasa Indonesia',
        tingkatKemampuan: 'Fasih'
      }
    ],
    riwayatKerja: [],
    riwayatJabatan: [
      {
        id: 'JBT-4',
        namaJabatan: 'Penyuluh Pertanian / Mandor Perkebunan Sawit',
        keterampilan: ['Kultur Jaringan', 'Manajemen Perkebunan', 'Pengendalian Hama'],
        minatSektor: 'Pertanian & Perkebunan',
        targetPenempatan: 'Dalam Negeri (Konawe Selatan)'
      }
    ],
    lampiran: [
      {
        id: 'LMP-11',
        jenis: 'KTP',
        namaFile: 'scan_ktp_rahmat_buram.jpg',
        ukuran: '120 KB',
        status: 'Perlu Perbaikan',
        tglUpload: '2026-01-10'
      }
    ]
  },
  {
    id: 'PLM-2026-005',
    noPendaftaran: 'REG-KNS-2026-0118',
    nomorAk1: '7405/AK-1/2026/00144',
    nik: '7405055502990001',
    namaLengkap: 'Dewi Anggraeni, S.Pd',
    tempatLahir: 'Laeya',
    tanggalLahir: '1999-02-15',
    jenisKelamin: 'Perempuan',
    agama: 'Islam',
    statusPernikahan: 'Belum Kawin',
    alamat: 'Jl. Pemuda No. 12, Punggaluku, Kec. Laeya',
    kecamatan: 'Laeya',
    kelurahan: 'Punggaluku',
    noHp: '082291002345',
    email: 'dewi.anggraeni.laeya@gmail.com',
    pendidikanTerakhir: 'S1',
    jurusanTerakhir: 'Pendidikan Bahasa Inggris',
    status: 'Kartu Dicetak',
    catatanVerifikasi: 'Persyaratan lengkap dan absah.',
    tglDaftar: '2026-01-16',
    tglVerifikasi: '2026-01-17',
    verifikatorNama: 'Hasbullah, S.Sos (Verifikator)',
    tglTte: '2026-01-18',
    pejabatTte: 'Drs. H. Aris Mahmud, M.Si (Kadisnakertrans Konsel)',
    fotoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80',
    riwayatPendidikan: [
      {
        id: 'EDU-6',
        tingkat: 'S1',
        namaInstitusi: 'Universitas Muhammadiyah Kendari',
        jurusan: 'Pendidikan Bahasa Inggris',
        tahunMasuk: '2017',
        tahunLulus: '2021',
        nilaiIpk: '3.80'
      }
    ],
    riwayatBahasa: [
      {
        id: 'BHS-7',
        bahasa: 'Bahasa Inggris',
        tingkatKemampuan: 'Fasih',
        sertifikasi: 'IELTS Band 6.5'
      }
    ],
    riwayatKerja: [
      {
        id: 'KRJ-4',
        namaPerusahaan: 'Bimbel Ganesha Konawe Selatan',
        jabatan: 'Tutor Bahasa Inggris',
        tahunMulai: '2022',
        tahunSelesai: '2025',
        deskripsiTugas: 'Mengajar kelas TOEFL preparation dan percakapan bisnis.'
      }
    ],
    riwayatJabatan: [
      {
        id: 'JBT-5',
        namaJabatan: 'Public Relations / Translator / Staff HRD',
        keterampilan: ['Bilingual Communication', 'Human Resource Management', 'Public Speaking'],
        minatSektor: 'Perkantoran & Sumber Daya Manusia',
        targetPenempatan: 'Dalam Negeri (Konawe Selatan)'
      }
    ],
    lampiran: [
      {
        id: 'LMP-12',
        jenis: 'KTP',
        namaFile: 'ktp_dewi_anggraeni.pdf',
        ukuran: '1.1 MB',
        status: 'Valid',
        tglUpload: '2026-01-16'
      },
      {
        id: 'LMP-13',
        jenis: 'Ijazah Terakhir',
        namaFile: 'ijazah_s1_dewi.pdf',
        ukuran: '2.1 MB',
        status: 'Valid',
        tglUpload: '2026-01-16'
      },
      {
        id: 'LMP-14',
        jenis: 'Pas Foto 3x4',
        namaFile: 'dewi_foto_formal.jpg',
        ukuran: '380 KB',
        status: 'Valid',
        tglUpload: '2026-01-16'
      }
    ]
  },
  {
    id: 'PLM-2026-006',
    noPendaftaran: 'REG-KNS-2026-0125',
    nik: '7405060404020002',
    namaLengkap: 'Zulham Efendi',
    tempatLahir: 'Andoolo',
    tanggalLahir: '2002-04-04',
    jenisKelamin: 'Laki-laki',
    agama: 'Islam',
    statusPernikahan: 'Belum Kawin',
    alamat: 'Kompleks Perkantoran Pemda Konsel, Andoolo',
    kecamatan: 'Andoolo',
    kelurahan: 'Andoolo',
    noHp: '085344332211',
    email: 'zulham.andoolo@gmail.com',
    pendidikanTerakhir: 'SMA/SMK',
    jurusanTerakhir: 'Administrasi Perkantoran (SMKN 1 Andoolo)',
    status: 'Menunggu Verifikasi',
    tglDaftar: '2026-01-24',
    fotoUrl: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=300&auto=format&fit=crop&q=80',
    riwayatPendidikan: [
      {
        id: 'EDU-7',
        tingkat: 'SMA/SMK',
        namaInstitusi: 'SMKN 1 Andoolo',
        jurusan: 'Otomatisasi & Tata Kelola Perkantoran',
        tahunMasuk: '2019',
        tahunLulus: '2022',
        nilaiIpk: '86.2'
      }
    ],
    riwayatBahasa: [
      {
        id: 'BHS-8',
        bahasa: 'Bahasa Indonesia',
        tingkatKemampuan: 'Fasih'
      }
    ],
    riwayatKerja: [],
    riwayatJabatan: [
      {
        id: 'JBT-6',
        namaJabatan: 'Staff Tata Usaha / Arsiparis',
        keterampilan: ['Pengarsipan Digital', 'Kearsipan Surat', 'MS Word & Excel'],
        minatSektor: 'Perkantoran Pemerintahan & Swasta',
        targetPenempatan: 'Dalam Negeri (Konawe Selatan)'
      }
    ],
    lampiran: [
      {
        id: 'LMP-15',
        jenis: 'KTP',
        namaFile: 'ktp_zulham.pdf',
        ukuran: '940 KB',
        status: 'Menunggu',
        tglUpload: '2026-01-24'
      },
      {
        id: 'LMP-16',
        jenis: 'Ijazah Terakhir',
        namaFile: 'ijazah_smkn1_andoolo.pdf',
        ukuran: '1.4 MB',
        status: 'Menunggu',
        tglUpload: '2026-01-24'
      },
      {
        id: 'LMP-17',
        jenis: 'Pas Foto 3x4',
        namaFile: 'pasfoto_zulham.jpg',
        ukuran: '310 KB',
        status: 'Menunggu',
        tglUpload: '2026-01-24'
      }
    ]
  }
];

// Data 4 Card Dashboard
export const dashboardMetrics = {
  totalPendaftar: 1428,
  diterima: 1150,
  diproses: 214,
  ditolak: 64,
  pertumbuhanBulanIni: '+12.4% dari bulan sebelumnya'
};

// Data Top 5 Kecamatan Terbanyak Permohonan Kartu Kuning AK-1
export const top5Kecamatan = [
  { rank: 1, kecamatan: 'Ranomeeto', jumlah: 382, persentase: 26.75, keterangan: 'Dekat kawasan bandara & penyangga Kota Kendari' },
  { rank: 2, kecamatan: 'Konda', jumlah: 315, persentase: 22.06, keterangan: 'Pusat pemukiman & jalur mobilitas tenaga kerja' },
  { rank: 3, kecamatan: 'Moramo', jumlah: 248, persentase: 17.37, keterangan: 'Sentra kawasan industri, pelabuhan & PLTU' },
  { rank: 4, kecamatan: 'Kolono', jumlah: 195, persentase: 13.66, keterangan: 'Sektor maritim, pertambangan & pertanian' },
  { rank: 5, kecamatan: 'Laeya', jumlah: 165, persentase: 11.55, keterangan: 'Ibukota lama & jalur perdagangan selatan' },
];

// Data Tabel Pendaftar Berdasarkan Pendidikan Terakhir
export const pendaftarByPendidikan = [
  { jenjang: 'SD / Sederajat', lakiLaki: 24, perempuan: 12, total: 36, persentase: '2.5%' },
  { jenjang: 'SMP / MTs Sederajat', lakiLaki: 68, perempuan: 44, total: 112, persentase: '7.8%' },
  { jenjang: 'SMA / SMK / MA', lakiLaki: 412, perempuan: 338, total: 750, persentase: '52.5%' },
  { jenjang: 'Diploma (D1 - D3)', lakiLaki: 88, perempuan: 104, total: 192, persentase: '13.4%' },
  { jenjang: 'Sarjana (S1 / D4)', lakiLaki: 154, perempuan: 170, total: 324, persentase: '22.7%' },
  { jenjang: 'Magister (S2)', lakiLaki: 8, perempuan: 6, total: 14, persentase: '1.0%' },
];

// Berita & Informasi seputar Kartu Kuning Kab. Konawe Selatan
export const beritaList: BeritaInformasi[] = [
  {
    id: 'BRT-01',
    judul: 'Alur dan Syarat Pembuatan Kartu Kuning (AK-1) Disnakertrans Konawe Selatan Tahun 2026',
    slug: 'alur-syarat-kartu-kuning-konsel-2026',
    ringkasan: 'Kini pencatatan kartu kuning bagi pencari kerja di Konawe Selatan telah terintegrasi digital dengan Tanda Tangan Elektronik (TTE) tersertifikasi BSrE.',
    kategori: 'Panduan AK-1',
    penulis: 'Humas Disnakertrans Konsel',
    tanggal: '28 Januari 2026',
    isPinned: true,
    gambar: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?w=800&auto=format&fit=crop&q=80',
    konten: `Dinas Tenaga Kerja dan Transmigrasi (Disnakertrans) Kabupaten Konawe Selatan terus meningkatkan mutu pelayanan publik dengan menerapkan sistem digitalisasi penerbitan Kartu Tanda Pencari Kerja atau Kartu Kuning (AK-1).

Persyaratan Utama:
1. Fotokopi/Scan KTP Elektronik domisili Kabupaten Konawe Selatan.
2. Fotokopi/Scan Ijazah Terakhir dan Transkrip Nilai yang telah dilegalisir.
3. Pas Foto formal ukuran 3x4 berwarna dengan latar belakang merah atau biru.
4. Sertifikat kompetensi kerja atau sertifikat bahasa asing (jika memiliki).
5. Kartu Kuning berlaku selama 2 (dua) tahun dengan ketentuan wajib lapor berkala setiap 6 bulan apabila belum mendapatkan penempatan kerja.`
  },
  {
    id: 'BRT-02',
    judul: 'Disnakertrans Konsel Gandeng Perusahaan Industri Moramo Buka Lowongan 500 Tenaga Kerja Lokal',
    slug: 'disnakertrans-buka-lowongan-industri-moramo',
    ringkasan: 'Pemberitahuan khusus bagi pemegang AK-1 Kabupaten Konawe Selatan, perusahaan hilirisasi dan logistik di kawasan Moramo membuka lowongan skala besar.',
    kategori: 'Info Lowongan',
    penulis: 'Bidang Penempatan Tenaga Kerja',
    tanggal: '22 Januari 2026',
    gambar: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&auto=format&fit=crop&q=80',
    konten: `Pemerintah Kabupaten Konawe Selatan melalui Dinas Tenaga Kerja dan Transmigrasi memfasilitasi rekrutmen tenaga kerja lokal untuk kebutuhan operasional pergudangan, operator alat berat, dan administrasi perkantoran. Pelamar diwajibkan telah terdaftar secara resmi di aplikasi AK-1 Konsel.`
  },
  {
    id: 'BRT-03',
    judul: 'Layanan Keliling Penerbitan Kartu Kuning Jemput Bola ke 25 Kecamatan se-Konawe Selatan',
    slug: 'layanan-keliling-ak1-konsel-2026',
    ringkasan: 'Memudahkan masyarakat di pelosok kecamatan seperti Kolono Timur, Tinanggea, hingga Mowila tanpa harus datang langsung ke Ibukota Andoolo.',
    kategori: 'Kegiatan Disnaker',
    penulis: 'Tim Pelayanan Mobile Disnakertrans',
    tanggal: '15 Januari 2026',
    gambar: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?w=800&auto=format&fit=crop&q=80',
    konten: `Program "Disnaker Menyapa Warga" hadir di kantor-kantor kecamatan setiap hari Selasa dan Kamis. Petugas verifikator membawa perangkat scanner dan cetak kartu portabel sehingga masyarakat dapat langsung menerima kartu fisik atau mengunduh dokumen AK-1 ber-TTE.`
  }
];

// Data User untuk Master Authentication
export const userAccountsData: UserAccount[] = [
  {
    id: 'USR-001',
    name: 'Administrator SI-AK1',
    username: 'admin.konsel',
    email: 'admin.disnaker@konawe-selatan.go.id',
    role: 'Superadmin',
    status: 'Aktif',
    createdAt: '2025-10-01',
    lastLogin: '2026-02-01 10:15 WITA'
  },
  {
    id: 'USR-002',
    name: 'Hasbullah, S.Sos',
    username: 'verifikator01',
    email: 'hasbullah@konawe-selatan.go.id',
    role: 'Verifikator',
    status: 'Aktif',
    createdAt: '2025-10-15',
    lastLogin: '2026-02-01 09:30 WITA'
  },
  {
    id: 'USR-003',
    name: 'Drs. H. Aris Mahmud, M.Si',
    username: 'kadis.disnaker',
    email: 'kadis.disnaker@konawe-selatan.go.id',
    role: 'Kepala Dinas',
    status: 'Aktif',
    createdAt: '2025-10-10',
    lastLogin: '2026-01-31 16:45 WITA'
  },
  {
    id: 'USR-004',
    name: 'Muh. Fadhil Ramadhan',
    username: 'fadhil98',
    email: 'fadhil.ramadhan@gmail.com',
    role: 'Masyarakat',
    status: 'Aktif',
    createdAt: '2026-01-14',
    lastLogin: '2026-01-25 14:10 WITA'
  },
  {
    id: 'USR-005',
    name: 'Siti Nurhaliza Indah',
    username: 'sitinurhaliza',
    email: 'sitinurhaliza.kns@yahoo.com',
    role: 'Masyarakat',
    status: 'Aktif',
    createdAt: '2026-01-18',
    lastLogin: '2026-01-20 11:20 WITA'
  }
];

// Data Kelompok User / Roles
export const userGroupsData: KelompokUser[] = [
  {
    id: 'GRP-1',
    kode: 'SUPERADMIN',
    namaKelompok: 'Super Administrator',
    deskripsi: 'Memiliki kewenangan penuh atas seluruh modul aplikasi, pengaturan menu dinamis, dan manajemen akun pengguna.',
    jumlahUser: 2,
    hakAksesMenu: ['1', '2', '3', '3.1', '3.2', '3.3', '3.4', '4', '5', '6', '6.1', '6.1.1', '6.1.2', '6.1.3']
  },
  {
    id: 'GRP-2',
    kode: 'VERIFIKATOR',
    namaKelompok: 'Petugas Verifikator AK-1',
    deskripsi: 'Bertanggung jawab melakukan verifikasi berkas permohonan kartu kuning, memberikan catatan revisi, dan menyetujui usulan.',
    jumlahUser: 4,
    hakAksesMenu: ['1', '2', '3', '3.1', '3.2', '3.4', '4', '5']
  },
  {
    id: 'GRP-3',
    kode: 'KADIS',
    namaKelompok: 'Kepala Dinas (Otorisator TTE)',
    deskripsi: 'Bertugas menandatangani dokumen AK-1 secara elektronik (TTE) menggunakan sertifikat digital resmi pemerintah.',
    jumlahUser: 1,
    hakAksesMenu: ['1', '2', '3', '3.3', '3.4', '4', '5']
  },
  {
    id: 'GRP-4',
    kode: 'MASYARAKAT',
    namaKelompok: 'Masyarakat / Pencari Kerja',
    deskripsi: 'Dapat mendaftar, melengkapi persyaratan kartu kuning (pendidikan, bahasa, kerja, jabatan, lampiran) dan memantau status permohonan.',
    jumlahUser: 1420,
    hakAksesMenu: ['1', '2', '3', '3.1', '3.4']
  }
];

// Data Master Menu List untuk Navigasi Dinamis
export const dynamicMenuList: MenuItem[] = [
  {
    id: '1',
    title: 'Beranda',
    url: '/dashboard',
    icon: 'LayoutDashboard',
    order: 1,
    isActive: true,
    roles: ['Superadmin', 'Verifikator', 'Kepala Dinas', 'Masyarakat']
  },
  {
    id: '2',
    title: 'Berita & Informasi',
    url: '/berita',
    icon: 'Newspaper',
    order: 2,
    isActive: true,
    roles: ['Superadmin', 'Verifikator', 'Kepala Dinas', 'Masyarakat']
  },
  {
    id: '3',
    title: 'Pelayanan AK-1',
    url: '',
    icon: 'FileText',
    order: 3,
    isActive: true,
    roles: ['Superadmin', 'Verifikator', 'Kepala Dinas', 'Masyarakat'],
    children: [
      {
        id: '3.1',
        title: 'Data Pelamar',
        url: '/pelayanan-ak1/data-pelamar',
        badge: 'Masyarakat',
        badgeColor: 'bg-emerald-100 text-emerald-700',
        order: 1,
        isActive: true,
        roles: ['Superadmin', 'Verifikator', 'Masyarakat']
      },
      {
        id: '3.2',
        title: 'Verifikasi Usulan',
        url: '/pelayanan-ak1/verifikasi',
        badge: 'Verifikator',
        badgeColor: 'bg-amber-100 text-amber-700',
        order: 2,
        isActive: true,
        roles: ['Superadmin', 'Verifikator']
      },
      {
        id: '3.3',
        title: 'Penandatanganan TTE',
        url: '/pelayanan-ak1/tte',
        badge: 'Kadis',
        badgeColor: 'bg-purple-100 text-purple-700',
        order: 3,
        isActive: true,
        roles: ['Superadmin', 'Kepala Dinas']
      },
      {
        id: '3.4',
        title: 'Cetak Kartu',
        url: '/pelayanan-ak1/cetak-kartu',
        badge: 'Siap Cetak',
        badgeColor: 'bg-blue-100 text-blue-700',
        order: 4,
        isActive: true,
        roles: ['Superadmin', 'Verifikator', 'Kepala Dinas', 'Masyarakat']
      }
    ]
  },
  {
    id: '4',
    title: 'Laporan Pelamar',
    url: '/laporan/pencari-kerja',
    icon: 'BarChart3',
    order: 4,
    isActive: true,
    roles: ['Superadmin', 'Verifikator', 'Kepala Dinas']
  },
  {
    id: '5',
    title: 'Laporan Data Pendidikan',
    url: '/laporan/pendidikan',
    icon: 'GraduationCap',
    order: 5,
    isActive: true,
    roles: ['Superadmin', 'Verifikator', 'Kepala Dinas']
  },
  {
    id: '6',
    title: 'Data Master',
    url: '',
    icon: 'Settings',
    order: 6,
    isActive: true,
    roles: ['Superadmin'],
    children: [
      {
        id: '6.1',
        title: 'Authentication',
        url: '',
        icon: 'Shield',
        order: 1,
        isActive: true,
        roles: ['Superadmin'],
        children: [
          {
            id: '6.1.1',
            title: 'Registrasi User',
            url: '/master/auth/users',
            order: 1,
            isActive: true,
            roles: ['Superadmin']
          },
          {
            id: '6.1.2',
            title: 'Kelompok Users',
            url: '/master/auth/roles',
            order: 2,
            isActive: true,
            roles: ['Superadmin']
          },
          {
            id: '6.1.3',
            title: 'Menu List',
            url: '/master/auth/menus',
            order: 3,
            isActive: true,
            roles: ['Superadmin']
          }
        ]
      }
    ]
  }
];

