# Laporan Kegiatan Magang Industri — Kelompok 3 XI RPL 1

Website statis untuk laporan magang industri **Kelompok 3 XI RPL 1 SMK Negeri 20 Jakarta** di **Biro Organisasi dan Sumber Daya Manusia (Biro OSDM), Sekretariat Jenderal Kementerian Kesehatan Republik Indonesia**. Proyek dibuat dengan **Vite + React (JavaScript) + Tailwind CSS v4**, memakai komponen **React Bits**, dan siap dipublikasikan ke **GitHub Pages**.

Periode magang: **1 Oktober – 30 November 2026**.
Tema: hitam pekat, garis dan teks berpendar putih, aksen monokrom, serta mode terang yang tetap elegan.

> Profil instansi (nama, alamat, visi, dan misi) mengikuti informasi publik Kemenkes RI. Nama pembimbing, anggota, NIS, tautan sosial, dan foto masih **contoh**. Ganti sebelum laporan dikumpulkan - panduannya ada di bagian [Mengganti data dan aset](#mengganti-data-dan-aset).

---

## Daftar isi

- [Fitur](#fitur)
- [Teknologi](#teknologi)
- [Struktur folder](#struktur-folder)
- [Menjalankan proyek dari nol](#menjalankan-proyek-dari-nol)
- [Perintah instalasi React Bits](#perintah-instalasi-react-bits)
- [Mengganti data dan aset](#mengganti-data-dan-aset)
- [Integrasi Google Sheets](#integrasi-google-sheets)
- [Penjelasan halaman dan komponen](#penjelasan-halaman-dan-komponen)
- [Tema, glow, dan animasi](#tema-glow-dan-animasi)
- [Deploy ke GitHub Pages](#deploy-ke-github-pages)
- [Script npm](#script-npm)
- [Aksesibilitas dan performa](#aksesibilitas-dan-performa)
- [Lisensi dan kredit](#lisensi-dan-kredit)

---

## Fitur

- **Empat halaman utama** dengan React Router `HashRouter`:
  - `/perusahaan` — Biodata Perusahaan
  - `/aktivitas` — Daily Activity
  - `/dokumentasi` — Dokumentasi
  - `/tentang` — Tentang Kami
- **Beranda** berisi hero, statistik `CountUp`, sorotan halaman, jurnal terbaru, galeri singkat, dan CTA.
- **Daily Activity**:
  - 4 anggota, total **88 entri** (22 entri per anggota) sebagai data demo.
  - Tab anggota, pencarian kata kunci, dan filter bulan otomatis dari tanggal jurnal.
  - Nama hari dihitung otomatis dari tanggal ISO.
  - Uraian pekerjaan langsung tampil di daftar, tanpa buka/tutup kartu.
  - URL menyimpan anggota aktif: `#/aktivitas?anggota=bagas`.
- **Dokumentasi**:
  - 12 foto dengan 6 kategori + filter “Semua Foto”.
  - Galeri masonry responsif.
  - **Lightbox custom** dengan tombol tutup, sebelumnya, berikutnya; navigasi keyboard `Esc`, `←`, `→`; focus trap sederhana; dan penguncian scroll.
  - 1 video YouTube dengan facade (iframe baru dimuat setelah tombol putar diklik).
- **Tentang Kami**: kartu profil lengkap (foto, nama, NIS, kelas, jurusan, sekolah, tempat magang, kompetensi, badge tools, pengalaman, dan tautan sosial).
- **Mode gelap/terang** dengan default gelap, tersimpan di `localStorage`, dan skrip anti-flash di `index.html`.
- **Navigasi aktif**, menu mobile dari `PillNav`, tombol **kembali ke atas**, dan animasi masuk saat scroll.
- **Responsif** untuk desktop, tablet, dan ponsel; animasi disederhanakan serta menghormati `prefers-reduced-motion`.
- **Data fleksibel**: membaca CSV Google Sheets yang dipublikasikan, lalu otomatis kembali ke `src/data/data.js` bila URL kosong/gagal.
- Struktur HTML semantik, skip link, label ARIA, alt text, dan fokus yang terlihat.

---

## Teknologi

| Bagian | Teknologi |
| --- | --- |
| Build tool | Vite 8 |
| UI | React 19 |
| Routing | React Router 7 (`HashRouter`) |
| Styling | Tailwind CSS v4 lewat `@tailwindcss/vite` |
| Animasi | GSAP + `@gsap/react`, Motion |
| Komponen animasi | React Bits (JavaScript + Tailwind) |
| Ikon galeri/nav | Hugeicons |
| Lint | Oxlint |
| Deploy | GitHub Actions + GitHub Pages |

---

## Struktur folder

```text
.
├─ .github/workflows/deploy.yml      # deploy otomatis ke GitHub Pages
├─ public/
│  ├─ .nojekyll                      # agar asset berawalan _ tetap disajikan
│  ├─ favicon.svg
│  └─ assets/
│     ├─ logo-kemenkes.svg
│     ├─ logo-kemenkes-mark.svg
│     ├─ kemenkes/gedung-kemenkes.jpg
│     ├─ dokumentasi/dok-1.jpg … dok-12.jpg
│     └─ profil/anggota-1.jpg … anggota-4.jpg
├─ src/
│  ├─ components/
│  │  ├─ Particles.jsx               # React Bits
│  │  ├─ SplitText.jsx
│  │  ├─ ShinyText.jsx
│  │  ├─ CountUp.jsx
│  │  ├─ DecryptedText.jsx
│  │  ├─ SpotlightCard.jsx
│  │  ├─ StarBorder.jsx
│  │  ├─ GlareHover.jsx
│  │  ├─ Masonry.jsx
│  │  ├─ PillNav.jsx
│  │  ├─ ClickSpark.jsx
│  │  ├─ FadeContent.jsx
│  │  ├─ layout/                     # Header, Footer, AppLayout, BackToTop, dll.
│  │  └─ ui/                         # Ikon, kartu, tab, lightbox, page header, dll.
│  ├─ data/
│  │  ├─ profiles.js                 # data profil peserta (paling sering diedit)
│  │  ├─ journals.js                 # jurnal harian peserta
│  │  ├─ data.js                     # instansi, dokumentasi, video, gabungan members
│  │  └─ config.js                   # SHEET_CSV_URL
│  ├─ hooks/
│  │  ├─ useSheetData.js             # fetch CSV + fallback lokal
│  │  ├─ useTheme.jsx
│  │  └─ useMediaQuery.js
│  ├─ pages/                         # Home, Company, DailyActivity, Documentation, About, Editor, JournalEditor, 404
│  ├─ utils/                         # asset, tanggal, parser CSV
│  ├─ App.jsx
│  ├─ index.css                      # tema, glow, light mode, reduced motion
│  └─ main.jsx
├─ index.html
├─ vite.config.js
├─ jsconfig.json
├─ components.json
└─ package.json
```

---

## Menjalankan proyek dari nol

### 1. Prasyarat

- **Node.js 20.19+** (disarankan 22 LTS) dan npm.
- Git (untuk deploy).
- Editor: VS Code atau sejenisnya.

### 2. Buat proyek Vite + React

```bash
npm create vite@latest laporan-magang-kemenkes -- --template react
cd laporan-magang-kemenkes
npm install
```

### 3. Install dependency utama

```bash
npm install react-router-dom tailwindcss @tailwindcss/vite
npm install gsap @gsap/react motion @hugeicons/react @hugeicons/core-free-icons
npm install -D oxlint
```

### 4. Pasang Tailwind v4

Tambahkan plugin Tailwind di `vite.config.js`:

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

Lalu di `src/index.css`, awali dengan:

```css
@import "tailwindcss";
```

> Proyek ini memakai sintaks Tailwind v4, misalnya `p-0!` dan `px-4!` (tanda `!` di akhir), bukan `!p-0` seperti Tailwind v3.

### 5. Siapkan alias `@` (dipakai CLI React Bits)

Buat `jsconfig.json`:

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": { "@/*": ["./src/*"] }
  },
  "include": ["src"]
}
```

Tambahkan juga alias di `vite.config.js`:

```js
import { fileURLToPath, URL } from 'node:url'

// di dalam defineConfig
resolve: {
  alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
},
```

### 6. Install komponen React Bits

Lihat [Perintah instalasi React Bits](#perintah-instalasi-react-bits). Komponen akan masuk ke `src/components` (flat). Untuk proyek ini, file tersebut **sudah tersedia**, jadi langkah ini hanya diperlukan bila ingin memasang ulang dari nol.

### 7. Jalankan

```bash
npm run dev
```

Buka URL yang ditampilkan Vite, biasanya:

```text
http://localhost:5173/laporan-magang-kemenkes/
```

Base path default adalah `/laporan-magang-kemenkes/`. Jika nama folder/repo berbeda, sesuaikan `repoName` di `vite.config.js` atau set environment variable `VITE_BASE_PATH`.

### 8. Build produksi

```bash
npm run build
npm run preview
```

Hasil build ada di folder `dist/`.

---

## Perintah instalasi React Bits

React Bits dipasang lewat CLI shadcn. Di dalam folder proyek:

```bash
npx shadcn@latest init
```

Pilih konfigurasi JavaScript + Tailwind. Jika diminta, gunakan `src/index.css` sebagai file CSS dan alias `@/components`.

Selanjutnya pasang komponen yang dipakai proyek ini:

```bash
npx shadcn@latest add https://reactbits.dev/r/Particles-JS-TW
npx shadcn@latest add https://reactbits.dev/r/SplitText-JS-TW
npx shadcn@latest add https://reactbits.dev/r/ShinyText-JS-TW
npx shadcn@latest add https://reactbits.dev/r/CountUp-JS-TW
npx shadcn@latest add https://reactbits.dev/r/DecryptedText-JS-TW
npx shadcn@latest add https://reactbits.dev/r/SpotlightCard-JS-TW
npx shadcn@latest add https://reactbits.dev/r/StarBorder-JS-TW
npx shadcn@latest add https://reactbits.dev/r/GlareHover-JS-TW
npx shadcn@latest add https://reactbits.dev/r/Masonry-JS-TW
npx shadcn@latest add https://reactbits.dev/r/PillNav-JS-TW
npx shadcn@latest add https://reactbits.dev/r/ClickSpark-JS-TW
npx shadcn@latest add https://reactbits.dev/r/FadeContent-JS-TW
```

Dependency tambahan yang dipakai komponen tersebut:

```bash
npm install gsap @gsap/react motion @hugeicons/react @hugeicons/core-free-icons
```

Pemetaan penggunaan:

| Kebutuhan | Komponen |
| --- | --- |
| Latar partikel | `Particles` |
| Judul hero/halaman | `SplitText` |
| Label berkilau | `ShinyText` |
| Statistik angka | `CountUp` |
| Teks terenkripsi | `DecryptedText` |
| Kartu sorotan | `SpotlightCard` |
| Tombol bergaris cahaya | `StarBorder` |
| Gambar dengan kilau | `GlareHover` |
| Galeri responsif | `Masonry` |
| Navigasi utama + menu mobile | `PillNav` |
| Efek klik | `ClickSpark` |
| Animasi masuk saat scroll | `FadeContent` |

---

## Mengganti data dan aset

Konten dibagi menjadi tiga file:

- **`src/data/profiles.js`** — nama, NIS, kelas, foto, bio, kompetensi, dan media sosial peserta.
- **`src/data/journals.js`** — jurnal harian tiap peserta.
- **`src/data/data.js`** — profil instansi, dokumentasi, video, dan penggabungan `members`.

### Cara paling mudah: lewat form di website

1. Jalankan `npm run dev` (atau `npm run preview` setelah build).
2. Buka alamat **`#/form-anggota`**, misalnya `http://localhost:5173/laporan-magang-kemenkes/#/form-anggota`.
3. Pilih tab anggota, lalu isi semua kolom. Pratinjau kartu langsung berubah dan draf tersimpan otomatis di browser.
4. Klik **Unduh profiles.js**.
5. Timpa `src/data/profiles.js` dengan file hasil unduhan.
6. Jalankan `npm run build`, lalu deploy ulang.

Halaman form tidak muncul di navigasi dan tidak perlu ikut dipublikasikan. Jika lebih suka mengedit file, buka `src/data/profiles.js` langsung — strukturnya sama dengan isian form.

### Cara paling mudah: mengganti jurnal harian

1. Buka alamat **`#/form-jurnal`**, misalnya `http://localhost:5173/laporan-magang-kemenkes/#/form-jurnal`.
2. Pilih tab anggota. Tambah, hapus, atau edit entri, lalu klik **Urutkan tanggal** bila perlu.
3. Klik **Unduh journals.js**.
4. Timpa `src/data/journals.js` dengan file hasil unduhan.
5. Jalankan `npm run build`, lalu deploy ulang.

Draf jurnal juga tersimpan otomatis di browser. Filter bulan di halaman Daily Activity dibuat otomatis dari tanggal jurnal, jadi bulan baru langsung muncul tanpa mengubah kode.

### Mengganti foto

Timpa file berikut (nama file jangan diubah):

- `public/assets/profil/anggota-1.jpg` … `anggota-4.jpg` — rasio 1:1, minimal 600 × 600 px.
- `public/assets/dokumentasi/dok-2.jpg` … `dok-12.jpg` — foto kegiatan.
- `public/assets/kemenkes/gedung-kemenkes.jpg` — foto gedung.

Form hanya mengubah teks dan nama file foto; file gambarnya tetap diganti manual di folder tersebut.

### Identitas situs, sekolah, dan instansi

- `site` — nama kelompok, kelas, jurusan, sekolah, tahun, periode, deskripsi, dan email sekolah.
- `company` — nama instansi, unit kerja, alamat, telepon, situs, visi, misi, nilai, struktur, pembimbing, dan tautan sosial.
- `navigation` — empat item navigasi utama.

Profil Kemenkes yang sudah terisi:

- Nama: Kementerian Kesehatan Republik Indonesia
- Unit: Biro Organisasi dan Sumber Daya Manusia (Biro OSDM), Sekretariat Jenderal
- Alamat: Jl. H.R. Rasuna Said Blok X-5 Kav. 4-9, Jakarta Selatan 12950
- Situs Setjen: https://setjen.kemkes.go.id
- Telepon: (021) 5201590

Visi dan enam misi diambil dari laman resmi Kemenkes. **Nama pembimbing, struktur unit, email, dan nomor pembimbing masih contoh** — isi bagian `company.mentor` dan `company.structure` dengan data sebenarnya.

### Anggota dan jurnal

Profil tiap anggota berada di `src/data/profiles.js` dalam objek `profiles`:

```js
export const profiles = {
  alya: {
    name: 'Nama Lengkap',
    nickname: 'Nama Panggilan',
    nis: '24251001',
    className: 'XI RPL 1',
    major: 'Rekayasa Perangkat Lunak',
    school: 'SMK Negeri 20 Jakarta',
    workplace: 'Kementerian Kesehatan RI — Biro OSDM',
    role: 'Frontend Developer',
    photo: 'assets/profil/anggota-1.jpg',
    quote: '...',
    bio: '...',
    competencies: ['React', 'Tailwind CSS'],
    tools: ['VS Code', 'Figma'],
    experience: ['...'],
    socials: [{ label: 'GitHub', href: 'https://github.com/' }],
  },
  // bagas, citra, dimas
}
```

`src/data/data.js` menggabungkan profil tersebut dengan jurnal dari `src/data/journals.js` menjadi array `members` yang dipakai semua halaman. Nama cukup diubah di satu tempat.

Jurnal tiap anggota berada di `src/data/journals.js`:

```js
export const journals = {
  alya: [
    {
      date: '2026-10-01',
      activity: 'Orientasi dan pengenalan tim',
      uraian: 'Pengenalan lingkungan kerja dan alur tim.',
    },
  ],
  // bagas, citra, dimas
}
```

Catatan jurnal:

- Tanggal **wajib** format `YYYY-MM-DD`.
- `uraian` berisi uraian pekerjaan hari itu. Tidak ada kolom hasil terpisah.
- Nama hari tidak perlu diisi; dihitung otomatis oleh `src/utils/date.js`.
- Data contoh berisi 22 entri per anggota (11 Oktober + 11 November).
- ID jurnal dibuat otomatis (`alya-1`, `alya-2`, …) saat data digabung, jadi tidak perlu ditulis.
- Filter bulan di halaman Daily Activity mengikuti tanggal yang ada di jurnal.
- Jika memakai Google Sheets, jurnal dari sheet akan menggantikan jurnal contoh untuk anggota yang datanya cocok.
- `id` anggota (`alya`, `bagas`, `citra`, `dimas`) dipakai untuk mencocokkan jurnal dan Google Sheets; sebaiknya jangan diubah.

### Dokumentasi dan video

- `documentationCategories` — kategori filter. Nilai `value` harus sama dengan `category` pada foto.
- `documentation` — 12 foto: `id`, `image`, `caption`, `alt`, `category`, `width`, `height`, opsional `span`.
- `video` — `youtubeId`, `title`, `description`, `note`, `poster`.

Ganti video contoh `aqz-KE-bpKQ` (Big Buck Bunny) dengan ID video kelompok. Jika video bersifat privat, gunakan setelan “Unlisted” agar tetap bisa di-embed.

### Foto dan logo

- Foto dokumentasi: `public/assets/dokumentasi/dok-1.jpg` … `dok-12.jpg`.
- Foto profil: `public/assets/profil/anggota-1.jpg` … `anggota-4.jpg`.
- Foto gedung Kemenkes: `public/assets/kemenkes/gedung-kemenkes.jpg` (dipakai di hero dan foto dokumentasi pertama).
- Logo resmi lengkap: `public/assets/logo-kemenkes.svg`.
- Lambang untuk header/footer/favicon: `public/assets/logo-kemenkes-mark.svg`.
- Favicon: `public/favicon.svg`.

Semua path aset di JSX melewati helper `asset()` di `src/utils/asset.js`, sehingga base path GitHub Pages tetap benar. Jika ukuran foto diganti, perbarui juga `width`/`height` di `data.js` agar rasio masonry akurat.

> **Penting:** foto dokumentasi selain gedung masih memakai stok contoh. Ganti dengan foto kegiatan kelompok yang asli sebelum laporan dikumpulkan. Foto profil juga masih contoh.

### Tautan sosial

Tautan sosial saat ini mengarah ke akun resmi Kemenkes atau halaman utama platform (contoh). Untuk kartu peserta, ganti dengan URL profil asli, misalnya:

```js
{ label: 'GitHub', href: 'https://github.com/username' }
```

---

## Integrasi Google Sheets

### Alur

1. `src/data/config.js` membaca `SHEET_CSV_URL`.
2. Jika kosong → langsung memakai `src/data/data.js` + `src/data/profiles.js` + `src/data/journals.js` (mode demo).
3. Jika diisi → `useSheetData` mengambil CSV, memetakan baris ke anggota, lalu menggabungkannya dengan profil dari `profiles.js`.
4. Jika fetch gagal / tidak ada baris yang cocok → tampilkan pesan ramah dan **tetap memakai data demo**.
5. Tombol **Coba lagi** memicu fetch ulang.

> Integrasi Google Sheets hanya untuk **jurnal**. Data profil (nama, NIS, foto, bio) diubah lewat form `#/form-anggota` atau langsung di `src/data/profiles.js`.

### Format sheet

Buat Google Form dengan pertanyaan berikut, lalu hubungkan ke Google Sheets:

| tanggal | anggota | uraian pekerjaan |
| --- | --- | --- |
| 2026-10-01 | alya | Pengenalan lingkungan kerja dan alur tim |
| 2026-10-01 | bagas | Instalasi tools dan penyiapan database lokal |

- Kolom `anggota` boleh berisi `id` (`alya`, `bagas`, `citra`, `dimas`), nama panggilan, atau nama lengkap.
- Format tanggal yang didukung: `2026-10-01`, `01/10/2026`, `1-10-2026`, `1 Oktober 2026`.
- Kolom alternatif juga dikenali: `nama`, `kegiatan`, `uraian`, `deskripsi`, `hasil`, dan `date`.
- Baris yang tidak memiliki tanggal atau uraian akan dilewati.
- Anggota yang tidak punya baris di sheet tetap memakai jurnal demo.

### Publikasi CSV

1. Di Google Sheets: **File → Share → Publish to web**.
2. Pilih sheet respons, format **Comma-separated values (.csv)**.
3. Salin URL, lalu isi:

```js
// src/data/config.js
export const SHEET_CSV_URL =
  'https://docs.google.com/spreadsheets/d/e/2PACX-xxxx/pub?gid=0&single=true&output=csv'
```

URL publik ini tidak memerlukan API key. Jangan memasukkan data pribadi sensitif ke sheet yang dipublikasikan.

---

## Penjelasan halaman dan komponen

### Beranda (`src/pages/HomePage.jsx`)

- Hero dengan `SplitText`, `ShinyText`, `StarBorder`, dan kartu `GlareHover`.
- Statistik `CountUp` dari `groupStats`.
- Empat kartu sorotan halaman memakai `SpotlightCard` + `FadeContent`.
- Daftar jurnal terbaru per anggota, dengan tautan langsung ke tab anggota.
- Galeri singkat tiga foto dan CTA ke Tentang Kami.

### Biodata Perusahaan (`src/pages/CompanyPage.jsx`)

Profil instansi, visi/misi, nilai, pembimbing, struktur unit, dan kontak. Data diambil dari `company` di `data.js`.

### Daily Activity (`src/pages/DailyActivityPage.jsx`)

- `MemberTabs` — tab dengan roving `tabindex` dan navigasi panah kiri/kanan.
- Pencarian mencocokkan uraian pekerjaan, tanggal, dan nama hari.
- Filter bulan dibuat otomatis dari tanggal jurnal.
- Entri dikelompokkan per bulan dan diurutkan kronologis.
- `JournalCard` menampilkan tanggal, hari otomatis, dan uraian pekerjaan secara langsung.
- Perubahan anggota disimpan di query string agar bisa dibagikan.

### Dokumentasi (`src/pages/DocumentationPage.jsx`)

- Filter kategori menghitung jumlah foto per kategori.
- `Masonry` dari React Bits menangani tata letak dan animasi.
- `Lightbox` buatan sendiri (`src/components/ui/Lightbox.jsx`) dipakai agar kontrol next/prev/close, keyboard, dan aksesibilitas konsisten.
- Video memakai pola facade: poster + tombol play, iframe YouTube baru dimuat setelah diklik.

### Tentang Kami (`src/pages/AboutPage.jsx`)

- Pengantar kelompok dan alur kerja.
- `ProfileCard` per anggota: foto, identitas lengkap, kompetensi, badge tools, pengalaman, dan tautan sosial.
- Daftar tools bersama dan catatan kontribusi.

### Layout (`src/components/layout/AppLayout.jsx`)

- Skip link, header, partikel latar, konten utama, footer, dan tombol kembali ke atas.
- Halaman selain beranda dimuat dengan `React.lazy` + `Suspense`.
- `ClickSpark` membungkus area aplikasi untuk efek klik halus.

### Hook dan util

| File | Fungsi |
| --- | --- |
| `hooks/useTheme.jsx` | Konteks tema, simpan ke `localStorage`, sinkronkan class `dark`/`light`. |
| `hooks/useSheetData.js` | Fetch CSV, loading/error, fallback, retry. |
| `hooks/useMediaQuery.js` | Deteksi `prefers-reduced-motion` dan breakpoint. |
| `utils/asset.js` | Gabungkan `import.meta.env.BASE_URL` dengan path aset. |
| `utils/date.js` | Parsing tanggal lokal, nama hari, format Indonesia. |
| `utils/csv.js` | Parser CSV (kutip, koma, baris baru) dan normalisasi tanggal. |

---

## Tema, glow, dan animasi

Semua warna dan intensitas glow diatur di `src/index.css`:

```css
:root {
  --bg: #050505;
  --text: #f5f5f5;
  --glow: 255, 255, 255;
  --glow-soft: 0 0 18px rgba(var(--glow), 0.12);
  --glow-med: 0 0 28px rgba(var(--glow), 0.2), 0 0 70px rgba(var(--glow), 0.07);
  --glow-text: 0 0 22px rgba(var(--glow), 0.35);
}

html.light {
  --bg: #f4f2ed;
  --text: #111111;
  --glow-soft: 0 0 18px rgba(0, 0, 0, 0.06);
  /* ... */
}
```

- Ubah `--glow` atau nilai `rgba` untuk mengatur intensitas pendaran.
- Kelas utilitas: `.glow-text`, `.glow-box`, `.glow-line`, `.glass`.
- Font: **Space Grotesk** untuk judul, **Inter** untuk isi, **Poppins** sebagai cadangan — dimuat dari Google Fonts di `index.html`.
- Mode terang memakai `html.light`; tombol tema ada di header.
- `prefers-reduced-motion` mematikan transisi/animasi panjang secara global, dan beberapa komponen juga menerima prop `reducedMotion`.

Untuk mengubah warna aksen tombol atau border, sesuaikan variabel `--line`, `--line-strong`, `--surface`, dan `--surface-strong`.

---

## Deploy ke GitHub Pages

Proyek memakai `HashRouter`, sehingga URL seperti `/#/aktivitas` tidak memerlukan konfigurasi rewrite di server.

### Cara otomatis (disarankan)

1. Buat repository GitHub, misalnya `laporan-magang-kemenkes`.
2. Push proyek ke branch `main`.
3. Buka **Settings → Pages**, lalu pilih **Source: GitHub Actions**.
4. Workflow `.github/workflows/deploy.yml` akan:
   - install dependency dengan `npm ci`,
   - build dengan `VITE_BASE_PATH` otomatis mengikuti nama repository,
   - upload `dist/` dan deploy ke Pages.
5. Setelah workflow selesai, situs tersedia di:

```text
https://<username>.github.io/<nama-repo>/
```

Jika nama repository **bukan** `laporan-magang-kemenkes`, workflow tetap benar karena base path diambil dari `github.event.repository.name`. Untuk build lokal, sesuaikan `repoName` di `vite.config.js` atau set `VITE_BASE_PATH`.

### Build manual

PowerShell:

```powershell
$env:VITE_BASE_PATH="/nama-repo/"
npm run build
```

Bash:

```bash
VITE_BASE_PATH=/nama-repo/ npm run build
```

Lalu unggah isi `dist/` ke branch `gh-pages` atau layanan hosting statis lain.

### Checklist sebelum deploy

- [ ] Isi profil peserta lewat `#/form-anggota` atau `src/data/profiles.js`.
- [ ] Isi jurnal harian lewat `#/form-jurnal` atau `src/data/journals.js`.
- [ ] Ganti nama anggota, NIS, sekolah, pembimbing, dan struktur unit.
- [ ] Ganti foto profil serta foto dokumentasi.
- [ ] Ganti `video.youtubeId`.
- [ ] Ganti tautan sosial dan kontak.
- [ ] Sesuaikan `repoName`/`VITE_BASE_PATH` bila nama repo berbeda.
- [ ] Jalankan `npm run lint` dan `npm run build`.
- [ ] Buka situs hasil deploy dan cek keempat halaman di ponsel.

---

## Script npm

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Menjalankan server pengembangan Vite. |
| `npm run build` | Build produksi ke `dist/`. |
| `npm run preview` | Melihat hasil build secara lokal. |
| `npm run lint` | Menjalankan Oxlint. |

---

## Aksesibilitas dan performa

- Skip link “Lewati ke konten”.
- Struktur heading hierarkis, `main`, `header`, `footer`, `nav`, `section`, `article`, dan `figure`.
- Semua gambar konten memiliki alt text; gambar dekoratif memakai `alt=""`.
- Tombol memiliki label ARIA; tab jurnal memakai `role="tablist"`, `aria-selected`, dan `aria-controls`.
- Lightbox: `role="dialog"`, `aria-modal`, fokus awal ke tombol tutup, focus trap, dan pengembalian fokus.
- Kontras teks mode gelap/terang disesuaikan agar label kecil tetap terbaca.
- `prefers-reduced-motion` menonaktifkan animasi panjang.
- Halaman selain beranda dimuat secara lazy; foto galeri dan avatar memakai `loading="lazy"` di area tertentu.
- Jika ingin memperkecil bundle, komponen React Bits yang tidak dipakai dapat dihapus, dan `Masonry`/`GSAP` dapat dipertimbangkan untuk dipisah dengan dynamic import.

---

## Lisensi dan kredit

- Kode proyek: bebas dipakai untuk keperluan laporan sekolah.
- Komponen animasi: [React Bits](https://reactbits.dev/).
- Logo Kementerian Kesehatan RI: [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Logo_Kementerian_Kesehatan_Republik_Indonesia_(2024_rev).svg).
- Foto gedung Kemenkes: [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Gedung_Kementerian_Kesehatan_Republik_Indonesia_(Kemenkes,_2024).jpg).
- Foto demo dokumentasi: Unsplash; foto profil demo: Pravatar.
- Ikon: Hugeicons dan ikon SVG kustom di `src/components/ui/Icons.jsx`.
- Video contoh: Big Buck Bunny (YouTube).

Pastikan mengganti seluruh data fiktif dan memeriksa lisensi/atribusi aset sebelum publikasi resmi.
