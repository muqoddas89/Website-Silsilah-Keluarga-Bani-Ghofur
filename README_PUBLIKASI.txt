BANI GHOFUR 1.0 (basis teknis V2.2.2) — GitHub Pages
1. Pastikan audit keamanan Supabase sudah ditinjau dan pengujian akses anon/admin dilakukan. Pastikan anggota/keluarga memahami publikasi data.
2. Salin config.js yang berfungsi dari V2.2.0. Hanya gunakan publishable/anon key, jangan service_role atau secret key. Jangan simpan password di repository. Email login admin dalam config dapat dilihat publik.
3. Cadangkan repository lama. Unggah isi folder ini ke root repository (index.html sejajar dengan assets/), termasuk .nojekyll. Hapus file lama yang tidak diperlukan setelah backup, terutama data JSON/CSV/SQL lama yang memuat data pribadi. Riwayat Git tetap dapat memuat file lama; jika pernah ada secret, rotasi dan bersihkan riwayat.
4. Settings > Pages > Deploy from a branch > main > /(root) > Save. Jika Pages sudah aktif, commit ke branch yang digunakan Pages.
5. Supabase Authentication > URL Configuration: sesuaikan Site URL dengan URL GitHub Pages. Tambahkan redirect URL tersebut jika diperlukan untuk alur auth berbasis redirect; login password biasa tidak memerlukan redirect.
6. Uji website publik di jendela incognito, termasuk pencarian pasangan, PDF, foto berizin, dan pastikan foto privat serta operasi tulis anon tidak dapat diakses. Uji admin dan super admin dengan akun masing-masing.
Paket berdasarkan V2.2.0. Wajib jalankan SQL Upgrade V2.2.2 (file terpisah) sebelum login. Akun Admin lama tanpa penugasan tidak lagi mendapat hak admin; Super Admin tetap memakai akun lama. Belum dipublikasikan atau diuji pada server produksi.
