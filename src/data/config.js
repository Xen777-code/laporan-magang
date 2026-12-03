/* =========================================================
   KONFIGURASI DATA GOOGLE SHEETS
   ---------------------------------------------------------
   Cara mengisi:
   1. Buat Google Form dengan pertanyaan:
      Tanggal, Anggota, Uraian Pekerjaan.
   2. Hubungkan Form ke Google Sheets (tab "Responses").
   3. Di Google Sheets pilih File > Share > Publish to web.
   4. Pilih sheet respons, format "Comma-separated values (.csv)".
   5. Salin URL hasil publish ke variabel di bawah.
   6. Isi kolom "Anggota" dengan id anggota (alya/bagas/citra/dimas)
      atau nama lengkap agar data bisa dipetakan.

   Jika URL dibiarkan kosong, website memakai data dari
   src/data/journals.js. Jika fetch gagal, website otomatis
   kembali ke data lokal dan menampilkan pesan yang ramah.
   ========================================================= */

export const SHEET_CSV_URL = ''

// Contoh format URL:
// export const SHEET_CSV_URL =
//   'https://docs.google.com/spreadsheets/d/e/2PACX-xxxx/pub?gid=0&single=true&output=csv'
