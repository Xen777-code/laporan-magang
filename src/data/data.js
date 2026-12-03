/* =========================================================
   DATA DUMMY WEBSITE
   ---------------------------------------------------------
   Semua konten demo ada di file ini supaya mudah diganti.
   Foto berada di public/assets/ dan dipanggil lewat helper
   asset() agar tetap jalan di GitHub Pages (base path).
   ========================================================= */

import { profiles } from './profiles'
import { journals } from './journals'

// Navigation dipakai Header dan Footer. Format href memakai "#/" karena
// aplikasi menggunakan HashRouter (aman untuk GitHub Pages).
export const navigation = [
  { label: 'Biodata Perusahaan', href: '#/perusahaan' },
  { label: 'Daily Activity', href: '#/aktivitas' },
  { label: 'Dokumentasi', href: '#/dokumentasi' },
  { label: 'Tentang Kami', href: '#/tentang' },
]

export const site = {
  name: 'Laporan Kegiatan Magang Industri',
  shortName: 'Laporan Magang',
  group: 'Kelompok 3',
  className: 'XI RPL',
  school: 'SMK Negeri 20 Jakarta',
  major: 'Rekayasa Perangkat Lunak',
  year: 2026,
  period: {
    start: '2026-10-01',
    end: '2026-11-30',
    label: '1 Oktober – 30 November 2026',
  },
  description:
    'Website dokumentasi magang industri Kelompok 3 XI RPL SMK Negeri 20 Jakarta di Biro Organisasi dan Sumber Daya Manusia (Biro OSDM), Sekretariat Jenderal Kementerian Kesehatan Republik Indonesia. Berisi profil instansi, jurnal harian kelompok, dokumentasi kegiatan, dan profil tim.',
}

export const company = {
  name: 'Kementerian Kesehatan Republik Indonesia',
  shortName: 'Biro OSDM',
  initials: 'OSDM',
  logo: 'assets/logo-kemenkes.svg',
  logoMark: 'assets/logo-kemenkes-mark.svg',
  tagline:
    'Biro Organisasi dan Sumber Daya Manusia — Sekretariat Jenderal Kementerian Kesehatan RI.',
  industry: 'Pemerintahan · Kesehatan · Organisasi dan Sumber Daya Manusia',
  founded: 1945,
  employees: 'Biro OSDM',
  address: 'Jl. H.R. Rasuna Said Blok X-5 Kav. 4-9, Jakarta Selatan 12950',
  workHours: 'Senin – Jumat, 08.00 – 16.00 WIB',
  website: 'https://setjen.kemkes.go.id',
  websiteLabel: 'setjen.kemkes.go.id',
  email: '',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Kementerian+Kesehatan+RI+Jl.+H.R.+Rasuna+Said+Blok+X-5+Jakarta',
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/kemenkes_ri/' },
    { label: 'YouTube', href: 'https://www.youtube.com/c/kementeriankesehatanri' },
    { label: 'Situs Kemenkes', href: 'https://kemkes.go.id' },
  ],
  history:
    'Kementerian Kesehatan Republik Indonesia adalah kementerian yang menyelenggarakan urusan pemerintahan di bidang kesehatan. Biro Organisasi dan Sumber Daya Manusia (Biro OSDM) merupakan unit kerja pada Sekretariat Jenderal yang mendukung pengelolaan organisasi, tata laksana, dan sumber daya manusia di lingkungan Kementerian Kesehatan. Melalui program magang, Biro OSDM membuka ruang bagi siswa SMK untuk mengenal proses kerja pemerintahan dan mengerjakan tugas pendukung secara terarah.',
  vision:
    'Masyarakat yang Sehat dan Produktif Guna Mewujudkan Indonesia Emas 2045.',
  missions: [
    'Mewujudkan masyarakat sehat pada seluruh siklus hidup.',
    'Memenuhi layanan kesehatan yang baik, adil, dan terjangkau.',
    'Mengimplementasikan sistem ketahanan kesehatan yang tangguh dan responsif.',
    'Menguatkan tata kelola dan pembiayaan kesehatan yang efektif, adil, dan berkelanjutan.',
    'Mengembangkan teknologi kesehatan yang maju.',
    'Mewujudkan Kementerian Kesehatan yang agile, efektif, dan efisien.',
  ],
  values: [
    {
      title: 'Berorientasi Pelayanan',
      text: 'Setiap pekerjaan diarahkan pada kebutuhan masyarakat dan unit kerja yang dilayani.',
    },
    {
      title: 'Akuntabel',
      text: 'Hasil kerja dicatat, diuji, dan dapat dipertanggungjawabkan kepada pemberi tugas.',
    },
    {
      title: 'Kolaboratif',
      text: 'Pekerjaan lintas bagian diselesaikan bersama dengan komunikasi yang terbuka.',
    },
  ],
  structure: [
    {
      name: 'Biro Organisasi dan Sumber Daya Manusia',
      role: 'Unit tempat magang',
      level: 'lead',
    },
    { name: 'Bagian Organisasi', role: 'Tata kelola organisasi', level: 'manager' },
    {
      name: 'Bagian Sumber Daya Manusia',
      role: 'Pengelolaan ASN',
      level: 'manager',
    },
    {
      name: 'Pengelola Sistem Informasi',
      role: 'Pendamping teknis',
      level: 'manager',
    },
  ],
  mentor: {
    name: 'Firmansyah',
    position: 'Biro OSDM — Sekretariat Jenderal Kemenkes RI',
    initials: 'F',
    quote:
      'Selama magang, kami ingin siswa terlibat langsung dalam pekerjaan nyata: memahami kebutuhan, mengerjakan tugas, menerima masukan, dan belajar bertanggung jawab atas hasilnya.',
    email: '',
    phone: '',
    phoneHref: '',
  },
}

/* =========================================================
   DATA PESERTA
   ---------------------------------------------------------
   Profil anggota TIDAK lagi ditulis di file ini. Semua profil
   ada di src/data/profiles.js.

   Cara termudah:
   - Buka halaman #/form-anggota saat website berjalan, isi
     formulir, lalu unduh profiles.js dan timpa file lama.
   - Atau edit langsung src/data/profiles.js.

   Jurnal tiap anggota ada di src/data/journals.js, lalu digabung
   dengan profil menjadi array `members` di bagian bawah.

   Ganti foto dengan menimpa file:
   public/assets/profil/anggota-1.jpg sampai anggota-4.jpg
   (rasio disarankan 1:1, minimal 600 x 600 px).

   `id` anggota (alya, bagas, citra, dimas) dipakai untuk tab,
   jurnal, dan Google Sheets; sebaiknya jangan diubah.
   ========================================================= */

// Helper kecil untuk membuat id unik pada jurnal.
const withIds = (prefix, list) =>
  list.map((entry, index) => ({ id: `${prefix}-${index + 1}`, ...entry }))

// Profil anggota dari profiles.js
export const members = Object.entries(profiles).map(([id, profile]) => ({
  id,
  ...profile,
}))

// Jurnal harian per kelompok (bukan per orang)
export const groupJournals = withIds('jurnal', journals)

export const documentationCategories = [
  { value: 'semua', label: 'Semua Foto' },
  { value: 'lingkungan-kerja', label: 'Lingkungan Kerja' },
  { value: 'aktivitas-pekerjaan', label: 'Aktivitas Pekerjaan' },
  { value: 'briefing-diskusi', label: 'Briefing / Diskusi' },
  { value: 'proses-proyek', label: 'Proses Proyek' },
  { value: 'hasil-kerja', label: 'Hasil Kerja' },
  { value: 'bersama-tim', label: 'Foto Bersama Tim' },
]

export const documentation = [
  {
    id: 'wa-1',
    image: 'assets/dokumentasi/wa-1.jpeg',
    caption: 'Dokumentasi kegiatan magang',
    alt: 'Dokumentasi kegiatan magang',
    category: 'aktivitas-pekerjaan',
    width: 1600,
    height: 1200,
  },
  {
    id: 'wa-2',
    image: 'assets/dokumentasi/wa-2.jpeg',
    caption: 'Dokumentasi kegiatan magang',
    alt: 'Dokumentasi kegiatan magang',
    category: 'aktivitas-pekerjaan',
    width: 1280,
    height: 720,
  },
  {
    id: 'wa-3',
    image: 'assets/dokumentasi/wa-3.jpeg',
    caption: 'Dokumentasi kegiatan magang',
    alt: 'Dokumentasi kegiatan magang',
    category: 'aktivitas-pekerjaan',
    width: 1280,
    height: 960,
  },
  {
    id: 'wa-4',
    image: 'assets/dokumentasi/wa-4.jpeg',
    caption: 'Dokumentasi kegiatan magang',
    alt: 'Dokumentasi kegiatan magang',
    category: 'aktivitas-pekerjaan',
    width: 1280,
    height: 960,
  },
  {
    id: 'wa-5',
    image: 'assets/dokumentasi/wa-5.jpeg',
    caption: 'Dokumentasi kegiatan magang',
    alt: 'Dokumentasi kegiatan magang',
    category: 'aktivitas-pekerjaan',
    width: 960,
    height: 1280,
  },
  {
    id: 'wa-6',
    image: 'assets/dokumentasi/wa-6.jpeg',
    caption: 'Dokumentasi kegiatan magang',
    alt: 'Dokumentasi kegiatan magang',
    category: 'aktivitas-pekerjaan',
    width: 1280,
    height: 960,
  },
  {
    id: 'wa-7',
    image: 'assets/dokumentasi/wa-7.jpeg',
    caption: 'Dokumentasi kegiatan magang',
    alt: 'Dokumentasi kegiatan magang',
    category: 'aktivitas-pekerjaan',
    width: 1600,
    height: 1200,
  },
  {
    id: 'wa-8',
    image: 'assets/dokumentasi/wa-8.jpeg',
    caption: 'Dokumentasi kegiatan magang',
    alt: 'Dokumentasi kegiatan magang',
    category: 'aktivitas-pekerjaan',
    width: 1200,
    height: 1600,
  },
  {
    id: 'wa-9',
    image: 'assets/dokumentasi/wa-9.jpeg',
    caption: 'Dokumentasi kegiatan magang',
    alt: 'Dokumentasi kegiatan magang',
    category: 'aktivitas-pekerjaan',
    width: 1200,
    height: 1600,
  },
]

export const video = {
  // TODO: Isi ID video YouTube dokumentasi kelompok (bagian setelah watch?v=)
  youtubeId: '',
  title: 'Video Profil Kegiatan Magang',
  description:
    'Ringkasan suasana magang, aktivitas harian, dan hasil proyek yang dikerjakan kelompok.',
  note: 'Belum ada video. Isi youtubeId di src/data/data.js.',
  poster: '',
}

// Statistik untuk halaman Beranda.
export const groupStats = [
  { label: 'Anggota Kelompok', value: members.length, suffix: '' },
  {
    label: 'Entri Jurnal',
    value: groupJournals.length,
    suffix: '',
  },
  { label: 'Foto Dokumentasi', value: documentation.length, suffix: '' },
  { label: 'Hari Magang', value: 0, suffix: '' },
]

export const getMember = (id) => members.find((member) => member.id === id)
