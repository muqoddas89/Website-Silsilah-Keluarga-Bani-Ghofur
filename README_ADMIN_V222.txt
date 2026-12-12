BANI GHOFUR 1.0 (basis teknis V2.2.2) — ADMIN DAN PENYUSUN SILSILAH

INSTALASI
- Cadangkan database (termasuk Auth, Storage/foto) dan website lama; lakukan uji pada salinan database jika tersedia.
- Jalankan file terpisah Bani_Ghofur_Upgrade_V222.sql di SQL Editor sebagai postgres, satu kali. Migrasi berbasis skema V2.1.4+; jika ada error jangan menghapus tabel atau mengulang import. Transaksi akan gagal tanpa commit.
- Salin config.js lama yang berfungsi ke folder ini. Hanya publishable/anon key, bukan service_role, secret key, atau password.
- Di Terminal Mac: cd ~/Downloads/Bani_Ghofur_V10 && python3 -m http.server 8022 --bind 127.0.0.1
- Buka http://localhost:8022. Jangan unggah SQL, cadangan data keluarga, atau file berisi password ke GitHub.

MEMBUAT ADMIN
1. Nonaktifkan pendaftaran publik di Authentication Supabase terlebih dahulu. Pastikan akun Super Admin lama masih dapat digunakan.
2. Login website sebagai Super Admin. Dashboard > Kelola Admin > ketik nama calon admin > pilih sugesti > Tentukan cabang.
3. Jika ada beberapa jalur biologis menuju Generasi 2, pilih satu cabang penugasan secara eksplisit. Satu admin dapat mengelola anggota yang mempunyai leluhur Generasi 2 tersebut, serta pasangan nonketurunan mereka. Anggota yang memiliki dua jalur bisa berada pada cakupan dua admin yang berbeda. Pernikahan yang melibatkan pasangan di luar cakupan dikelola Super Admin.
4. Salin ID email teknis unik berformat UUID@bani-ghofur.example. Di Supabase Authentication > Users > Add user, buat akun dengan ID tersebut dan password kuat yang unik, aktifkan Auto Confirm User. Jangan kirim email ke alamat teknis; domain .example bukan alamat email pribadi yang dapat menerima pesan. Pastikan pembuatan akun benar-benar berhasil dan akun tidak didaftarkan oleh pihak lain. Jika layanan Auth menolak format alias ini, hentikan aktivasi dan laporkan error.
5. Kembali ke website, klik Aktifkan / ubah penugasan admin. Pembatasan ditentukan oleh ID anggota dan ID cabang, bukan teks nama.
6. Bagikan password awal secara privat; pengaturan ulang password dilakukan oleh pengelola Supabase. Admin login dengan memilih nama dari sugesti dan memasukkan password, tanpa mengetik email.
7. Super Admin dapat mengubah penugasan atau mencabut akses. Akun admin bersama dari versi lama tanpa penugasan tidak memiliki hak admin.

PENYUSUN SILSILAH
Login Super Admin > Dashboard > Kontak > Penyusun Silsilah. Isi nama dan keterangan/peran (satu baris atau beberapa baris), Simpan. Kosongkan untuk menyembunyikan bagian tersebut. Teks tampil di bagian Kontak bagi publik; tidak ada nama yang dibuat otomatis.

BATASAN DAN PENGUJIAN
- Admin dapat menambah anggota lalu mengunggah foto melalui Edit profil setelah tersimpan. Super Admin tetap dapat mengunggah foto langsung pada pembuatan anggota.
- Admin tidak dapat mengarsipkan akar Generasi 2, admin aktif, atau anggota dengan anak aktif. Pengubahan graf secara langsung hanya Super Admin, sedangkan tambah/arsip melalui fungsi terkontrol.
- Uji akun Super Admin, akun admin dari dua cabang berbeda, dan mode publik. Uji edit di cabang sendiri dan penolakan edit di luar cabang (termasuk percobaan API dengan sesi admin sendiri pada database uji), foto privat, tambah anak/pasangan, pencabutan akses, dan publikasi Penyusun Silsilah.
- Sintaks JS dan alur UI menggunakan fixture offline telah diuji. SQL belum dijalankan di PostgreSQL/Supabase aktual; validasi RLS, alias Auth, dan hak akses produksi masih wajib dilakukan sebelum publikasi.
