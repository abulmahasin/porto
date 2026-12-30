# Abul Mahasin — Full-Stack Developer

## Membuka portofolio

Ekstrak ZIP dan klik dua kali **Abul-Mahasin.html** di browser. Gambar, galeri, font, model potret, dan CV sudah tersimpan di berkas ini. Tautan ke layanan luar tetap membutuhkan internet.

Untuk mengedit kode, gunakan folder **dist**. Jalankan server lokal dari direktori hasil ekstrak.

    python3 -m http.server 8080 --directory dist

Buka http://localhost:8080. Setelah selesai mengedit, jalankan perintah berikut dengan Node.js 18 atau yang lebih baru untuk memperbarui berkas offline.

    node offline.mjs

Untuk hosting statis, unggah isi folder dist. Sebelum dibagikan kepada publik, periksa kembali kontak pada CV dan data yang terlihat di tangkapan layar.

## Menjelajahi karya

- Kartu Abux membuka studi kasus aplikasi desktop, fitur, galeri, dan tautan GitHub. Sumber deskripsi dan kelima screenshot WebP di dist/media/abux adalah [README, package.json, dan docs/screenshots Abux](https://github.com/abulmahasin/abux/tree/58f6e619df3ea8d3c5213398ae0fac5a64e0c941).
- Klik kartu AKARIS di beranda atau buka Projects. Pilih Mobile app untuk enam tampilan atau Admin web untuk tiga tampilan. Klik gambar untuk memperbesarnya. Gunakan tombol panah untuk melihat gambar berikutnya dan Esc untuk kembali.
- DMA Mobile memiliki tiga layar Mobile app untuk petugas dan pegawai serta dua layar Admin web. Klik gambar untuk melihat versi besar. Properti webStart menunjukkan indeks awal tampilan web.
- All projects membuka sepuluh proyek. Demo penilaian 360°, maintenance dan KPI menggunakan data simulasi dan berjalan lokal.
- Daftar proyek ada di dist/projects.json. Untuk menambahkan URL App Store resmi, isi properti apple pada AKARIS. Properti play berisi URL Google Play. Objek screens menyimpan pasangan berkas, judul dan keterangan. Sumber gambar AKARIS tersimpan di dist/media/akaris.
- Jika mengubah urutan proyek, sesuaikan indeks featured dan demos di dist/app.js dan data-project pada dist/index.html.
- Bagian About menampilkan potret biasa dan mode ASCII. Untuk mengganti CV, gunakan nama dist/Abul-Mahasin.pdf.

## Studio potret

Gerakkan kursor di beranda atau seret wajah untuk memutar potret. Pilih Netral, Senyum, atau Ketawa langsung di bawah potret. Gunakan tombol panah saat fokus berada pada potret dan Home untuk kembali ke depan.

dist/avatar.js menampilkan 32 posisi per ekspresi dengan interval kontrol 11,25°. Tujuh belas gambar per ekspresi termasuk delapan tampak belakang bersama. Lima belas posisi lainnya dicerminkan. Seluruh gambar bergerak tanpa peregangan wajah atau penumpukan dua foto. Arah merupakan perkiraan visual. Tidak ada akses kamera atau pengiriman data gerakan.

## Aset

Tangkapan layar dan materi AKARIS disediakan oleh pemilik portofolio. Potret tambahan dan ilustrasi sampul karya lain dibuat secara generatif. Ikon teknologi berasal dari Simple Icons. Hak merek dimiliki masing-masing pemilik. Lisensi font Geist ada di dist/fonts.

Gerakan kepala mengikuti kursor dengan peredaman, batas rotasi, dan kedalaman yang diperhalus di sekitar kacamata. Browser memakai WebGL bila tersedia, dengan Canvas 2D sebagai cadangan.

## AC Maintenance Request dan tatapan

Studi kasus AC memuat enam layar mobile dan empat layar web di dist/media/ac. Demo menggunakan data simulasi dari penugasan sampai verifikasi. DMA tetap menjadi proyek tersendiri.

Pada ekspresi Neutral dan Smile di beranda, kedua iris mengikuti kursor dengan arah yang sama dan respons lebih cepat daripada kepala. Ekspresi Laugh mempertahankan mata yang menyipit. Fungsi eyeRig memakai koordinat khusus untuk tekstur 1254 piksel. Kalibrasi ulang batas kelopak bila mengganti potret.

Galeri AKARIS, DMA dan AC memiliki pratinjau gambar per platform. Gunakan tombol panah, geser gambar di ponsel atau klik untuk membuka galeri layar penuh. Indeks proyek menggunakan gambar dasbor, sampul atau ikon sesuai ketersediaan aset.

CSMHR menggantikan proyek penilaian 360° tersendiri. Tujuh modul dapat dibuka dari detail proyek. Dua gambar pertama merupakan ilustrasi antarmuka, sedangkan gambar ketiga adalah laporan penilaian. Galeri khusus web memakai webStart bernilai 0.

Grafik 360° di CSMHR hanya memuat delapan kompetensi yang terlihat dalam cuplikan anonim. Setelah memperbarui nilai review di projects.json, jalankan node report.mjs sebelum node offline.mjs.

## Bahasa

Bahasa Inggris menjadi pilihan awal. Tombol EN dan ID menyimpan pilihan pengunjung di browser. Terjemahan antarmuka dan proyek ada di dist/language.js. Jika urutan proyek atau galeri berubah, sesuaikan juga idProjects. Jalankan node report.mjs lalu node offline.mjs untuk membuat ulang grafik dua bahasa dan versi offline.

## Rotasi manual

Setelah diseret, potret mempertahankan arah dan kemiringan selama halaman terbuka. Gunakan Reset view atau Kembali ke depan untuk mengaktifkan lagi gerak kepala mengikuti kursor. Saat memilih ekspresi dari tampak belakang, potret kembali menghadap depan.
