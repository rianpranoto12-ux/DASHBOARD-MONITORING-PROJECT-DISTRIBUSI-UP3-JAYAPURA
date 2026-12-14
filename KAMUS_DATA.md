# Kamus data impor 2027

| Kolom | Isi |
|---|---|
| id | ID unik, misalnya AI27-001 atau AO27-001 |
| fund | AI atau AO |
| category | Kelompok sesuai program pada Referensi_Kategori.json |
| program | Jenis program sesuai pilihan dashboard |
| title | Nama pekerjaan |
| background | Latar belakang pekerjaan |
| evidence | Bukti/temuan pendukung |
| output | Output/indikator hasil |
| location | Lokasi atau identitas aset |
| unitMeasure | Satuan volume: unit, kms, batang, titik, paket, dll. |
| volume_0 | Volume UP3 Jayapura |
| volume_1 | Volume ULP Jayapura |
| volume_2 | Volume ULP Abepura |
| volume_3 | Volume ULP Sentani |
| volume_4 | Volume ULP Arso |
| volume_5 | Volume ULP Genyem |
| volume_6 | Volume ULP Sarmi |
| price | RAB per output dalam rupiah, angka tanpa pemisah ribuan |
| score_0–5 | Skor bulat 1–5: Keandalan, Keselamatan, Urgensi, Pelayanan, Kesiapan, Efisiensi |
| critical | true atau false |
| reason | Alasan prioritas kritis; wajib jika critical=true |
| quarter | TW I, TW II, TW III, TW IV, atau kosong |
| pic | Penanggung jawab |
| status | Draft, Verifikasi, Diajukan, Disetujui, Ditunda, Ditolak, Pelaksanaan, Selesai |
| progress | Progres fisik 0–100 |
| analysis | Analisa |
| evaluation | Evaluasi |
| mitigation | Rencana mitigasi/tindak lanjut |
| budgetType | AI: Murni/Luncuran. AO: Operasi |
| benefit | Manfaat/dampak terukur |
| reference | Referensi usulan/persetujuan |
| approved | Anggaran disetujui total pekerjaan (Rp) |
| contract | Nilai kontrak total pekerjaan (Rp) |
| realized | Realisasi anggaran total pekerjaan (Rp) |
| startDate | Tanggal mulai, YYYY-MM-DD |
| finishDate | Tanggal selesai, YYYY-MM-DD |
| readiness_0–5 | Kajian teknis, survei/lokasi, desain, RAB rinci, lahan/perizinan, material |

Setiap readiness diisi Belum diisi, Proses, Siap, atau Tidak diperlukan. Kolom numerik yang belum diketahui dibiarkan kosong; dalam JSON gunakan null. Nilai nol adalah angka 0. Teks yang mengandung koma pada CSV harus dikutip; simpan melalui Excel/Google Sheets dengan format CSV UTF-8.
