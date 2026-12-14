# Monitoring Pekerjaan Anggaran Distribusi 2027

PLN UP3 Jayapura. Gabungan AI dan AO, dengan box Usulan dan Pekerjaan Terlaksana.

## Membuka dashboard

1. Ekstrak seluruh ZIP ke satu folder.
2. Klik dua kali `index.html`. Jangan pindahkan HTML tanpa folder pendukungnya.
3. Pada mode ini, perubahan tersimpan di browser/perangkat yang digunakan. Menu Ekspor data menghasilkan cadangan JSON. Impor cadangan tersebut untuk memindahkan data ke perangkat lain.

Semua grafik, formulir, filter, mode paparan, dan data awal dapat digunakan tanpa pustaka CDN. Membaca Google Sheets memerlukan internet dan akses sheet yang sesuai.

## Menjalankan dengan data bersama melalui server

Memerlukan Node.js 20 atau lebih baru. Tidak memerlukan instalasi paket tambahan.

```bash
node server.mjs
```

Buka `http://127.0.0.1:3000`. Data perubahan disimpan di `storage/state.json`. Server ini terpisah dari database dashboard ChatGPT yang sebelumnya diterbitkan.

Untuk akses jaringan, tetapkan password. Nama pengguna: `admin`.

PowerShell:

```powershell
$env:DASHBOARD_PASSWORD="isi-password-Anda"
$env:HOST="0.0.0.0"
node server.mjs
```

Linux/macOS:

```bash
DASHBOARD_PASSWORD='isi-password-Anda' HOST=0.0.0.0 node server.mjs
```

Gunakan HTTPS pada hosting. Set `PORT` bila port perlu diubah. Set `DATA_DIR` ke direktori penyimpanan persisten pada hosting. Cadangkan `state.json` dan pastikan direktori tersebut tetap tersedia saat aplikasi dimulai ulang atau dideploy ulang. Server menolak akses jaringan tanpa password. Jangan memasukkan password ke `config.js`.

`config.js`: `storage: 'auto'` memilih API server bila tersedia; bila HTML dibuka sebagai file atau disajikan oleh hosting statis tanpa API, data disimpan di browser. Pilihan `local` memaksa penyimpanan browser; `server` mewajibkan API. `apiBase` dibiarkan kosong untuk server satu domain.

## Data awal

Paket mengambil salinan data dashboard gabungan saat dibuat: 41 draft, terdiri dari 8 AI dan 33 AO. Volume, harga, pagu, kontrak dan realisasi yang belum diisi tetap kosong. Data contoh tidak menyatakan pekerjaan telah dilaksanakan atau anggaran telah disetujui.

- `data/data-awal.json`: data terstruktur untuk impor/cadangan awal.
- `data/data-awal.js`: salinan data untuk pemuatan HTML langsung tanpa server.
- Kedua file tidak berubah otomatis saat pengguna mengedit. Perubahan tersimpan di browser atau `storage/state.json`, sesuai mode.
- Untuk mengganti data awal pada distribusi baru, ubah JSON dan jalankan `node tools/sync-data.mjs` untuk memperbarui JS. Perangkat yang telah menyimpan data tetap menggunakan data tersimpannya.
- Tidak ada sinkronisasi otomatis antara paket ini dan dashboard ChatGPT. Gunakan Ekspor/Impor JSON untuk memindahkan perubahan.

## Alur pekerjaan

- Usulan: Draft, Verifikasi, Diajukan, Disetujui, Ditunda, Ditolak.
- Pekerjaan Terlaksana: Pelaksanaan dan Selesai.
- Ubah status pada Detail/Edit; pekerjaan otomatis muncul dalam box yang sesuai.
- Progres fisik (%) terpisah dari realisasi anggaran (Rp).
- RAB = jumlah volume unit × RAB per output. Isi 0 jika tidak ada kebutuhan dan kosong jika belum diketahui. Total RAB pekerjaan memerlukan seluruh volume unit dan harga terisi.
- Anggaran disetujui, nilai kontrak dan realisasi merupakan total per pekerjaan, bukan alokasi per ULP.
- Pagu indikatif pada versi ini merupakan satu pagu gabungan. Filter tidak membagi pagu tersebut.
- Nilai prioritas memakai matriks yang tersedia pada menu Matriks prioritas.

## Template impor

Buka CSV di Excel/Google Sheets, isi data, lalu simpan sebagai CSV UTF-8. Template tersedia di folder `templates` dan dapat diunduh dari dashboard.

- Gabungan: 41 draft AI/AO.
- AI: 8 jenis usulan investasi.
- AO: 33 contoh usulan operasi, termasuk Pangkas Pohon (kms) dan Tebang Pohon (batang).
- `Referensi_Kategori.json`: pemetaan kategori dan program.
- ID yang sama diperbarui saat impor; ID baru ditambahkan. Pratinjau impor menunjukkan jumlahnya sebelum diterapkan.
- Impor JSON/CSV memindahkan record pekerjaan. Impor tidak mengganti pagu; atur pagu melalui tombol Atur pagu.

Baca `KAMUS_DATA.md` untuk arti kolom. Data pada impor harus sesuai pilihan kategori, skema, kesiapan dan status.

## Isi paket

- `index.html`: halaman utama.
- `assets/style.css`: tampilan responsif.
- `assets/app.js`: logika dashboard, grafik, formulir, impor dan ekspor.
- `config.js`: konfigurasi mode penyimpanan.
- `data/`: data awal JSON dan JS.
- `templates/`: CSV dan referensi kategori.
- `server.mjs`: server Node.js dengan penyimpanan file, autentikasi dan pemeriksaan revisi.
- `lib/validation.mjs`: validasi data server.
- `cloudflare/`: sumber Worker versi online awal untuk deployment Cloudflare D1.
- `tools/sync-data.mjs`: memperbarui JS data awal dari JSON.
- `tests.mjs`: pemeriksaan perhitungan, impor dan penyimpanan lokal.

## Cloudflare D1

Folder `cloudflare` adalah alternatif server Node.js dan memakai Worker online dengan API `/api/state`. HTML dan data awalnya tertanam di `worker.js`; mengubah `assets/app.js` tidak mengubah Worker tersebut. Isi `database_id` pada `wrangler.jsonc`, terapkan `0000_records.sql` ke database, lalu deploy menggunakan akun Cloudflare Anda. Hosting Cloudflare mandiri perlu pengamanan akses tersendiri; login privat ChatGPT dari Site asal dikelola platform dan tidak ikut dalam file ekspor.
