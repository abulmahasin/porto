// Translated copy stays separate from media and shared numeric data.
const idProjects = [
  {
    "modules": [
      [
        "Data pegawai dan kehadiran tim",
        "Tim SDM memperbarui data pegawai, jabatan, dan penempatan di tiap unit. Begitu membuka aplikasi Android, atasan bisa melihat siapa saja yang hadir hari ini."
      ],
      [
        "Layanan mandiri di Android dan iOS",
        "Pegawai dapat melihat jadwal, membaca pengumuman dan pesan masuk, serta mengecek hari libur, kegiatan, dan ulang tahun di kalender. Aplikasi juga menyediakan pemulihan kata sandi, kebijakan privasi, dan informasi tentang AKARIS."
      ],
      [
        "Formulir di Android",
        "Tim SDM bisa membuat atau menyalin formulir, menyesuaikan kolom, menerbitkannya, dan memperpanjang batas waktu pengisian. Setelah memeriksa jawaban, tim bisa meminta revisi. Pegawai menerima notifikasi di Android dan bisa melampirkan berkas atau foto serta mengubah jawaban jika diizinkan."
      ],
      [
        "Presensi kerja dan kegiatan",
        "Pegawai bisa mencatat jam masuk dan pulang tanpa koneksi internet. Ada juga presensi khusus untuk kegiatan. AKARIS mencocokkan catatan dengan jadwal, memeriksa lokasi GPS dan foto, serta menandai dugaan pemalsuan lokasi. Aturan lokasi menyesuaikan saat pegawai pindah tugas atau belum mendapat lokasi kerja."
      ],
      [
        "Jadwal dan perubahan sif",
        "Tim SDM bisa menyusun jadwal berulang dari templat sif dan mengatur hari libur nasional, khusus, maupun perusahaan. Saat libur, aplikasi menjelaskan mengapa pegawai tidak bisa mencatat kehadiran. Kalender langsung menampilkan cuti dan perubahan sif. Jika perubahan dibatalkan, jadwal semula kembali tanpa menghapus catatan kehadiran."
      ],
      [
        "Cuti dan izin",
        "Pegawai bisa mengecek sisa cuti, melimpahkan tugas, dan memantau pengajuan. AKARIS memberi tahu jika tanggalnya bertabrakan dengan pengajuan yang masih menunggu atau sudah disetujui. Sisa cuti diperbarui otomatis dengan memperhitungkan hari libur dan batas cuti tiap periode."
      ],
      [
        "Alur persetujuan",
        "Tim SDM menentukan kelompok, anggota, dan urutan persetujuan. Pengajuan dari ponsel otomatis diteruskan kepada pihak yang berwenang sesuai aturan yang sama."
      ],
      [
        "Laporan kehadiran dan riwayat perubahan",
        "Tim SDM dapat memantau lokasi presensi pada peta secara langsung, memeriksa aktivitas harian, dan membuka rincian bulanan tiap pegawai. Data bisa disaring, direkap, dan diekspor. Sistem mencatat setiap koreksi dan penghapusan."
      ],
      [
        "Aktivasi akun dan hak akses",
        "Admin bisa mencari akun yang belum aktif berdasarkan unit atau jabatan, mengirim undangan aktivasi satu per satu atau sekaligus, dan membantu pegawai mengatur ulang kata sandi. Admin juga bisa mengatur layanan mandiri, mengubah peran, serta menonaktifkan atau menghapus akun. Beberapa izin hanya tersedia bagi Super Admin."
      ],
      [
        "Pengajuan pegawai dan administrasi",
        "Pegawai dapat mengajukan perubahan data dan menyampaikan masukan. Admin dapat mengelola data pengunjung dan menerbitkan surat peringatan (SP)."
      ]
    ],
    "hook": "Tim SDM Al Kautsar mengelola jadwal, kehadiran, dan gaji lebih dari 300 pegawai dalam satu aplikasi.",
    "summary": "Saya mengembangkan AKARIS (Al Kautsar Resource Information System) untuk lebih dari 300 pegawai Yayasan Al Kautsar. Tim SDM mengatur jadwal, memantau kehadiran, dan menghitung gaji lewat web. Di Android dan iOS, pegawai bisa melihat jadwal, mencatat jam masuk dan pulang, serta mengajukan cuti.",
    "payroll": [
      [
        "Gaji pokok dan tunjangan prestasi",
        "Seperti pada skema ASN, gaji pokok mengikuti golongan dan pangkat pegawai sesuai tabel gaji yang berlaku. Besaran tunjangan prestasi mengacu pada hasil tes tahunan DP2T."
      ],
      [
        "Tabel gaji dan kenaikan berkala",
        "Tim SDM bisa menyalin atau mengimpor tabel gaji, menentukan persentase kenaikan, mengecualikan golongan tertentu, dan membulatkan nominal gaji. AKARIS mengingatkan tim jika ada perubahan yang belum disimpan."
      ],
      [
        "Penggajian bulanan dan potongan",
        "Tim SDM mengatur tanggal pembayaran, batas akhir periode, dan aturan prorata. Perhitungan gaji mencakup gaji pokok, tunjangan, iuran BPJS, dan pajak. Potongan dana sosial hanya berlaku bagi pegawai yang dipilih. Tim SDM juga dapat mengelola pinjaman pegawai."
      ],
      [
        "Simulasi pajak",
        "Tim SDM dapat membandingkan perhitungan pajak penghasilan dengan dan tanpa skema tarif efektif rata-rata (TER)."
      ]
    ],
    "screens": [
      [
        "Jadwal harian",
        "Di beranda, pegawai bisa melihat jadwal kerja hari ini dan kegiatan yang sudah membuka presensi."
      ],
      [
        "Presensi kegiatan",
        "Sebelum pegawai mengisi presensi, aplikasi menampilkan persyaratan kegiatan seperti foto, verifikasi lokasi, atau keduanya."
      ],
      [
        "Riwayat kehadiran",
        "Meski sif berakhir lewat tengah malam, jam masuk dan pulang tetap tercatat dalam satu sif. AKARIS juga menandai pegawai yang pulang lebih awal."
      ],
      [
        "Verifikasi lokasi",
        "Untuk sif dengan batas lokasi, aplikasi memastikan pegawai berada dalam radius yang diizinkan sebelum mengambil swafoto."
      ],
      [
        "Layanan pegawai",
        "Pegawai dapat mengisi presensi, mengajukan cuti, dan mengakses informasi gaji dalam satu aplikasi."
      ],
      [
        "Rilis di Google Play",
        "AKARIS tersedia di Google Play dan App Store."
      ],
      [
        "Dasbor admin",
        "Tim SDM dapat memeriksa kehadiran harian, meninjau pengajuan cuti, membuka kalender kerja, dan menerbitkan pengumuman. Menu penggajian menyediakan fitur penyesuaian dan pemrosesan gaji bulanan."
      ],
      [
        "Analisis kehadiran",
        "Tim SDM dapat menyaring data per departemen, membandingkan tren bulanan, dan mengekspor hasilnya. Identitas pegawai disamarkan dalam pratinjau ini."
      ],
      [
        "Portal SDM",
        "Portal AKARIS menyatukan data pegawai, izin dan cuti, presensi, serta penggajian. Pegawai juga bisa mengakses aplikasi mobile dari halaman ini."
      ]
    ]
  },
  {
    "organization": "Proyek mandiri · Pengelolaan fasilitas",
    "hook": "AC di ruangan kurang dingin? Ikuti prosesnya dari laporan pertama hingga pengecekan setelah perbaikan.",
    "summary": "Saya membuat portal web untuk menjadwalkan perawatan AC dan membagi tugas ke teknisi. Di lokasi, teknisi cukup memindai kode QR pada AC untuk melihat riwayat servis, lalu mengunggah foto hasil pekerjaan lewat ponsel. Pelapor bisa memastikan AC sudah berfungsi kembali.",
    "skills": "Jadwal servis • Identifikasi QR • Surat perintah kerja • Verifikasi perbaikan",
    "screens": [
      [
        "Tugas teknisi",
        "Teknisi dapat mencari tugas berdasarkan nomor perintah kerja, kode AC, atau lokasi, lalu menyaringnya berdasarkan status."
      ],
      [
        "Kondisi unit",
        "Pengelola gedung dapat memeriksa unit yang beroperasi dan melacak permintaan perbaikan."
      ],
      [
        "Laporan gangguan",
        "Penanggung jawab ruangan dapat melaporkan gangguan dan memverifikasi hasil perbaikan dari layar yang sama."
      ],
      [
        "Pemindaian QR",
        "Pindai kode QR untuk melihat riwayat perbaikan unit. Jika kamera tidak tersedia, masukkan kode secara manual."
      ],
      [
        "Riwayat perbaikan",
        "Periksa perintah kerja dan catatan teknisi sebelum mengonfirmasi hasil perbaikan."
      ],
      [
        "Tren servis",
        "Bandingkan aktivitas servis antarperiode dan lihat jumlah unit yang berfungsi di setiap gedung."
      ],
      [
        "Dasbor operasional",
        "Admin memilih klien, meninjau permintaan perbaikan, lalu menerbitkan perintah kerja untuk setiap unit AC."
      ],
      [
        "Jadwal perawatan",
        "Admin bisa menyaring jadwal berdasarkan lokasi, frekuensi, atau status untuk mencari unit yang terlambat diservis atau belum punya jadwal perawatan."
      ],
      [
        "Portal admin",
        "Contoh jadwal mingguan menunjukkan cara admin mengatur servis, memantau suhu, dan mengelola perintah kerja."
      ],
      [
        "Masuk sebagai admin",
        "Admin dapat menjadwalkan perawatan setiap satu, tiga, atau enam bulan dan menugaskan teknisi."
      ]
    ]
  },
  {
    "hook": "CSMHR membantu tim SDM mengelola penilaian kinerja dan pergantian awak kapal untuk lebih dari 750 karyawan di sembilan unit bisnis.",
    "summary": "Saya mengembangkan CSMHR untuk Barokah Perkasa Group. Tim SDM menggunakannya untuk mengelola data karyawan, menilai kinerja, dan mengatur pergantian awak kapal di sembilan unit bisnis. Penilaian 360° yang dulu memakan waktu satu hingga dua bulan kini selesai dalam beberapa hari.",
    "skills": "HRIS perusahaan • Aplikasi web • 750+ pegawai",
    "screens": [
      [
        "Dasbor pegawai",
        "Contoh dasbor ini memperlihatkan cara pegawai mengakses uraian jabatan, indikator kinerja, dan kalender cuti."
      ],
      [
        "Akses cepat",
        "Pintasan untuk menambahkan pegawai, memeriksa saldo cuti, dan membuka laporan kompetensi."
      ],
      [
        "Hasil penilaian 360°",
        "Cuplikan laporan kompetensi tanpa identitas pegawai. Buka grafik untuk membandingkan kompetensi inti dan teknis. Selisih positif berarti hasil penilaian melampaui target."
      ]
    ],
    "modules": [
      [
        "KPI",
        "Karyawan melaporkan capaian bulanan sesuai target. Atasan memeriksa hasilnya sebelum memberi persetujuan."
      ],
      [
        "PI",
        "Setiap uraian jabatan dilengkapi indikator kinerja, target, dan bobot."
      ],
      [
        "Izin dan cuti",
        "Pegawai memeriksa saldo cuti dan mengajukan permohonan kepada atasan."
      ],
      [
        "Penilaian kinerja 360°",
        "Penilaian dari atasan, rekan kerja, dan bawahan langsung dirangkum dalam satu laporan kompetensi."
      ],
      [
        "Administrasi surat",
        "Tim SDM mengelola surat kepegawaian dan memantau penerbitan surat peringatan."
      ],
      [
        "Manajemen pegawai",
        "Tim SDM memperbarui data pegawai dan memantau perpanjangan kontrak."
      ],
      [
        "Pergantian awak kapal",
        "Koordinator mengatur penempatan dan jadwal pergantian awak kapal."
      ]
    ]
  },
  {
    "title": "Manajemen asrama",
    "summary": "Saya membuat aplikasi untuk mencatat kehadiran siswa dalam kegiatan asrama, izin, dan pelanggaran tata tertib. Pengelola memakai catatan ini untuk mengevaluasi kegiatan dan menghitung honor wali asuh.",
    "skills": "Laravel • MySQL • Pelaporan"
  },
  {
    "title": "KPI-PI Dashboard",
    "organization": "Proyek mandiri · Web dan mobile",
    "hook": "Coba isi capaian bulanan sebagai karyawan, lalu beralih peran menjadi atasan untuk meninjau dan menyetujui hasilnya.",
    "summary": "Dasbor ini terhubung dengan sistem kepegawaian perusahaan, jadi data karyawan, unit bisnis, dan atasan sudah tersedia. Karyawan mengisi capaian KPI dan PI setiap bulan. Atasan bisa meminta revisi atau menyetujui laporan. Hasil yang sudah disetujui bisa dilihat per karyawan, bulan, dan unit bisnis.",
    "skills": "Flutter • Laravel • Analitik",
    "screens": [
      [
        "Skor bulanan",
        "Contoh data tiga unit bisnis fiktif. Skor tahunan dihitung dari rata-rata skor selama 12 bulan."
      ],
      [
        "Dasbor KPI",
        "Tampilan asli dasbor untuk membandingkan capaian bulanan dan menyaring data berdasarkan tahun, bulan, unit bisnis, dan divisi."
      ],
      [
        "Halaman masuk",
        "Karyawan dan atasan masuk ke dasbor KPI-PI dengan akun perusahaan."
      ]
    ]
  },
  {
    "title": "Arsip digital dan presensi",
    "summary": "Saya membuat arsip digital agar tim SDM mudah mencari dokumen dan surat peringatan. Saya juga menghubungkan sistem SDM perusahaan dengan layanan presensi pihak ketiga.",
    "skills": "Manajemen dokumen • Integrasi API"
  },
  {
    "title": "Visualisasi gudang dan situs web",
    "summary": "Saya membuat model gudang 3D di SketchUp untuk membantu tim logistik merencanakan tata letak. Saya juga merancang materi visual dan mengelola situs perusahaan.",
    "skills": "SketchUp • Visualisasi 3D • Web"
  },
  {
    "title": "Manajemen persuratan",
    "organization": "Aplikasi administrasi",
    "summary": "Saya membuat aplikasi agar staf bisa mencatat surat masuk dan keluar, menyimpan lampiran, dan meneruskan surat ke pihak yang perlu menindaklanjutinya.",
    "skills": "Web • Otomatisasi alur kerja"
  },
  {
    "hook": "Pegawai melaporkan kerusakan lewat ponsel. Admin meninjau laporan dan menugaskan teknisi lewat dasbor web.",
    "summary": "Saya membuat DMA Mobile agar pegawai bisa melaporkan kerusakan dan memantau perbaikan lewat ponsel. Admin memeriksa dan menyetujui laporan di dasbor web, lalu memilih teknisi. Tugasnya langsung muncul di aplikasi teknisi.",
    "skills": "Aplikasi mobile • Web admin • Persetujuan perbaikan • Perintah kerja",
    "screens": [
      [
        "Tugas teknisi",
        "Teknisi dapat mencari tugas berdasarkan lokasi, memeriksa prioritas, dan membedakan tugas baru dari pekerjaan yang sedang berlangsung."
      ],
      [
        "Laporan pegawai",
        "Pegawai dapat melaporkan kerusakan AC dan melihat apakah laporannya masih menunggu peninjauan, sedang diproses, atau sudah selesai."
      ],
      [
        "Masuk di ponsel",
        "Pegawai dan teknisi masuk ke DMA Mobile untuk mengakses fitur sesuai peran masing-masing."
      ],
      [
        "Masuk sebagai admin",
        "Portal web memperlihatkan alur perbaikan dan memberi admin akses ke antrean permintaan."
      ],
      [
        "Dasbor admin",
        "Admin meninjau dan menyetujui tiket, menugaskan teknisi, serta memantau tingkat penyelesaian. Peringatan stok menunjukkan bahan yang perlu diisi ulang."
      ]
    ]
  },
  {
    "organization": "Proyek mandiri",
    "hook": "Pantau server, cek perubahan berkas, dan kembalikan rilis sebelumnya dari satu aplikasi desktop.",
    "summary": "Saya membuat Abux untuk pengembang yang mengelola server sendiri. Terminal SSH, SFTP, dan pengelola basis data tersedia dalam satu aplikasi untuk macOS, Windows, dan Linux. Setiap rilis punya folder tersendiri sehingga versi yang sedang berjalan tetap aktif jika proses build gagal.",
    "modules": [
      [
        "Terminal SSH dan transfer berkas",
        "Buka terminal dan bandingkan folder lokal dengan folder di server sebelum menyinkronkan berkas lewat SFTP."
      ],
      [
        "Basis data dan pencadangan",
        "Akses MySQL lewat koneksi SSH dan jadwalkan pencadangan ke komputer. Abux memeriksa hasilnya secara otomatis."
      ],
      [
        "Rilis dan rollback",
        "Aktifkan kembali rilis sebelumnya tanpa mengulang proses build. Jika pemeriksaan setelah rilis gagal, Abux otomatis kembali ke versi sebelumnya."
      ],
      [
        "Pengaturan lingkungan",
        "Periksa variabel .env dengan nilai sensitif yang disamarkan. Abux membuat cadangan sebelum menyimpan perubahan."
      ],
      [
        "Kondisi dan keamanan server",
        "Pantau penggunaan sumber daya di beberapa server dan tinjau temuan keamanan tanpa mengubah konfigurasi server."
      ]
    ],
    "screens": [
      [
        "Riwayat rilis",
        "Lihat rilis yang aktif dan pilih versi sebelumnya untuk diaktifkan kembali."
      ],
      [
        "Sinkronisasi folder",
        "Periksa berkas yang akan diunggah, diunduh, atau dihapus sebelum menyetujui perubahan."
      ],
      [
        "Dasbor server",
        "Pantau penggunaan CPU, memori, dan penyimpanan serta layanan yang bermasalah."
      ],
      [
        "Pengaturan lingkungan",
        "Editor menandai variabel yang belum diisi dan hak akses berkas yang terlalu luas."
      ],
      [
        "Pemindaian keamanan",
        "Tinjau temuan berdasarkan tingkat risiko dan ekspor laporan dalam format Markdown."
      ]
    ]
  }
]
const idText={
'Developer tools':'Alat pengembang','Desktop application':'Aplikasi desktop','Key features':'Fitur utama','View on GitHub':'Lihat di GitHub',
'Projects':'Proyek','Experience':'Pengalaman','About':'Tentang','Contact':'Kontak','Download CV':'Unduh CV','Navigation menu':'Menu navigasi','Introduction':'Perkenalan','Developer':'Pengembang','Full-Stack Developer':'Full-Stack Developer','Technologies':'Teknologi','View projects':'Lihat proyek',
'I build web and mobile apps for schools, shipping companies and HR teams.':'Saya membuat aplikasi web dan mobile untuk sekolah, perusahaan pelayaran, dan tim SDM.',
'Admin web':'Web admin','Mobile app':'Aplikasi mobile','Explore AKARIS for web, Android and iOS':'Jelajahi AKARIS untuk web, Android, dan iOS','Drag to rotate Abul’s portrait':'Seret untuk memutar potret Abul','Drag to rotate':'Seret untuk memutar','3D avatar of Abul Mahasin wearing black glasses':'Avatar 3D Abul Mahasin berkacamata hitam',
'Selected work':'Proyek pilihan','Project index':'Daftar proyek','All projects':'Semua proyek','Filter projects':'Filter proyek','All':'Semua','Web & mobile':'Web dan mobile','Enterprise':'Perusahaan','Operations':'Operasional','Creative':'Kreatif','Education':'Pendidikan','View case study':'Lihat studi kasus','Maintenance  /  Mobile + Web':'Pemeliharaan / Mobile + Web','HRIS modules':'Modul HRIS','Next project':'Proyek berikutnya',
'Dec 2024 – Present / Lampung':'Des 2024 – Sekarang / Lampung','Dec 2020 – Nov 2024 / North Jakarta':'Des 2020 – Nov 2024 / Jakarta Utara',
'Full-Stack Developer · Business Process Automation':'Full-Stack Developer · Otomatisasi Proses Bisnis',
'CSMHR · Enterprise HRIS':'CSMHR · HRIS Perusahaan','Programming Specialist · HR Division':'Spesialis Pemrograman · Divisi SDM','Digital archive & attendance':'Arsip digital dan presensi',
'I built a digital archive for HR, connected employee records to an external attendance system and modeled a warehouse in SketchUp to help plan logistics.':'Saya membuat arsip digital untuk tim SDM dan menghubungkan data karyawan dengan aplikasi presensi pihak ketiga. Saya juga membuat model gudang di SketchUp untuk membantu perencanaan logistik.',
'Portrait style':'Gaya potret','Photo':'Foto','About me':'Tentang saya',
'Get in touch':'Hubungi saya','Let’s talk':'Mari mengobrol','Copy email address':'Salin alamat email','Back to top':'Kembali ke atas','Email copied':'Email disalin','Address selected. Use your device’s copy command.':'Alamat dipilih. Gunakan perintah salin di perangkat Anda.',
'Expression':'Ekspresi','Neutral':'Netral','Smile':'Senyum','Laugh':'Ketawa','Loading portrait…':'Memuat potret…','View unavailable. Try another angle.':'Tampilan tidak tersedia. Coba sudut lain.','View unavailable. Try another angle or reload the page.':'Tampilan tidak tersedia. Coba sudut lain atau muat ulang halaman.',
'Project screenshots':'Tangkapan layar proyek','Close image':'Tutup gambar','Previous screenshot':'Gambar sebelumnya','Next screenshot':'Gambar berikutnya','Close project':'Tutup proyek','Previous screen':'Layar sebelumnya','Next screen':'Layar berikutnya','All screenshots':'Semua tangkapan layar','Web application':'Aplikasi web','Admin dashboard':'Dasbor admin','Daily schedule':'Jadwal harian','Technician tasks':'Tugas teknisi',
'Enlarge AC maintenance benefits infographic':'Perbesar infografik manfaat perawatan AC','Zoom infographic':'Perbesar infografik','AC maintenance benefits':'Manfaat perawatan AC','AC Maintenance Request · Benefits':'AC Maintenance Request · Manfaat',
'AC maintenance benefits: scan a QR code to access unit records and request repairs, follow progress in real time, review repair statistics and plan preventive service.':'Pindai kode QR untuk melihat data AC, mengajukan perbaikan, memantau status, memeriksa statistik, dan merencanakan perawatan berkala.',
'Core competencies':'Kompetensi inti','Technical competencies':'Kompetensi teknis','Service excellence':'Pelayanan prima','Teamwork':'Kerja sama','Professionalism':'Profesionalisme','Integrity':'Integritas','Discipline':'Disiplin','Accounts payable & accounts receivable':'Utang dan piutang usaha','Banking instruments':'Instrumen perbankan','Tax management':'Manajemen pajak','Core':'Inti','Technical':'Teknis','CSMHR  /  ANONYMIZED EXCERPT':'CSMHR / CUPLIKAN ANONIM','360° competency review':'Penilaian kompetensi 360°','Blue bars show assessed levels. The vertical line marks the target. Gap = result − target.':'Batang biru menunjukkan hasil penilaian dan garis tegak menunjukkan target. Selisih dihitung dari hasil dikurangi target.',
'Complete a 360° review cycle':'Selesaikan penilaian 360°','Manager reviews':'Penilaian atasan','Peer reviews':'Penilaian rekan kerja','Direct reports':'Bawahan langsung','Review status':'Status penilaian','Waiting for feedback':'Menunggu masukan','Ready to compile':'Siap direkap','Report ready':'Laporan siap','Submit last peer review':'Kirim penilaian terakhir dari rekan kerja','Compile report':'Susun laporan','Feedback from all three groups is now in one report.':'Masukan dari ketiga kelompok telah dirangkum dalam satu laporan.',
'Handle an AC repair request':'Tangani laporan gangguan AC','AC unit':'Unit AC','Work order':'Perintah kerja','Technician':'Teknisi','Pending':'Menunggu','Unassigned':'Belum ditugaskan','Reported':'Dilaporkan','Team A':'Tim A','Assigned':'Ditugaskan','In progress':'Dikerjakan','Awaiting review':'Menunggu pemeriksaan','Verified':'Terverifikasi','Assign Team A':'Tugaskan Tim A','Scan the QR code':'Pindai kode QR','Submit repair photos':'Kirim foto perbaikan','Verify repair':'Verifikasi perbaikan','The room coordinator confirmed that the AC is cooling again. The repair is now in the unit’s service history.':'Penanggung jawab ruangan memastikan AC sudah dingin kembali. Perbaikan tercatat dalam riwayat servis unit.',
'Review a monthly target':'Tinjau target bulanan','Actual':'Realisasi','Achievement':'Pencapaian','40 tasks':'40 tugas','36 tasks':'36 tugas','Draft':'Draf','In review':'Ditinjau','Approved':'Disetujui','Submit result':'Kirim hasil','Approve result':'Setujui hasil','The approved result is now available in the monthly report.':'Hasil yang disetujui telah masuk ke laporan bulanan.','Reset demo':'Ulangi demo','Run again':'Coba lagi','Interactive demo · Sample data':'Demo interaktif · Data contoh','Orange':'Oranye','Dark':'Gelap'
}
const isID=()=>document.documentElement.lang==='id'
function tr(value){
 if(!isID()||typeof value!=='string')return value
 if(Object.hasOwn(idText,value))return idText[value]
 return value.replace(/^(\d+) of /,'$1 dari ').replace(/^Result /,'Hasil ').replace(/^Gap /,'Selisih ').replace(/^Available on the /,'Tersedia di ')
}
function translateProjects(items){
 if(!isID())return items
 return items.map((item,i)=>{
  const copy=idProjects[i]
  const local={...item,...copy,category:tr(item.category)}
  if(item.screens)local.screens=item.screens.map(([url],k)=>[item.review&&k===2?reviewID:url,...copy.screens[k]])
  return local
 })
}
// Save only translatable text and attributes so switching never replaces interactive elements.
const localizedNodes=[]
const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT)
while(walker.nextNode()){
 const n=walker.currentNode,original=n.data,key=original.trim().replace(/\s+/g,' ')
 if(Object.hasOwn(idText,key))localizedNodes.push(()=>{n.data=isID()?original.replace(original.trim(),idText[key]):original})
}
for(const el of document.querySelectorAll('[aria-label],[title],[alt]')){
 for(const attr of ['aria-label','title','alt']){
  const value=el.getAttribute(attr)
  if(value&&Object.hasOwn(idText,value))localizedNodes.push(()=>el.setAttribute(attr,tr(value)))
 }
}
const reviewID='media/csmhr/review-id.svg'
const description=document.querySelector('meta[name=description]')
const englishDescription=description.content
function setLanguage(lang){
 document.documentElement.lang=lang
 document.title='Abul Mahasin — '+tr('Full-Stack Developer')
 description.content=isID()?'Portofolio Abul Mahasin. Jelajahi Abux, AKARIS, dan aplikasi web, mobile, serta desktop yang saya kembangkan.':englishDescription
 localizedNodes.forEach(update=>update())
 for(const btn of document.querySelectorAll('[data-lang]'))btn.setAttribute('aria-pressed',btn.dataset.lang===lang)
 document.querySelector('#languages').setAttribute('aria-label',isID()?'Bahasa':'Language')
}
