/* SipalingASN — tabel bahan soal TIU verbal
   Pembuat soal otomatis (js/gen-verbal.js) merangkai soal dari tabel ini.
   Menambah baris di sini langsung menambah variasi soal, tanpa mengubah kode.

   analogi   : tiap hubungan berisi pasangan kata [A, B]. "ket" menjelaskan hubungan
               ({a} dan {b} diganti kata). tunggal:true berarti B hanya cocok untuk satu A.
   silogisme : S = kelompok, A & B = keterangan (diawali kata kerja, agar bisa diberi "tidak"),
               G = kelompok lain yang sebagian anggotanya S, X = kelompok yang pasti bukan S.
   implikasi : p → q → r beserta ingkarannya (np, nq, nr).
   induktif  : pengamatan berulang, simpulan yang wajar, simpulan keliru, penguat, pelemah, netral. */
(function (root) {
  "use strict";
  var T = (root.CPNS.tabel = root.CPNS.tabel || {});

  T.analogi = [
    { rel: "alat-guna", ket: "{a} adalah alat untuk {b}", pasangan: [
      ["GUNTING", "MEMOTONG"], ["PENA", "MENULIS"], ["SAPU", "MEMBERSIHKAN"], ["KOMPOR", "MEMASAK"], ["JARUM", "MENJAHIT"],
      ["CANGKUL", "MENGGALI"], ["TIMBANGAN", "MENIMBANG"], ["KUAS", "MELUKIS"], ["PENGGARIS", "MENGGARIS"], ["KAMERA", "MEMOTRET"], ["TELESKOP", "MENEROPONG"]] },
    { rel: "profesi-alat", ket: "{a} bekerja menggunakan {b}", pasangan: [
      ["PETANI", "CANGKUL"], ["NELAYAN", "JALA"], ["PENJAHIT", "JARUM"], ["PELUKIS", "KUAS"], ["DOKTER", "STETOSKOP"],
      ["TUKANG KAYU", "GERGAJI"], ["FOTOGRAFER", "KAMERA"], ["KOKI", "WAJAN"], ["PEMADAM KEBAKARAN", "SELANG"], ["PENEBANG", "KAPAK"]] },
    { rel: "profesi-tempat", ket: "{a} bekerja di {b}", pasangan: [
      ["GURU", "SEKOLAH"], ["HAKIM", "PENGADILAN"], ["PETANI", "SAWAH"], ["APOTEKER", "APOTEK"], ["PUSTAKAWAN", "PERPUSTAKAAN"],
      ["MONTIR", "BENGKEL"], ["PERAWAT", "RUMAH SAKIT"], ["KOKI", "DAPUR"], ["DOSEN", "KAMPUS"], ["TELLER", "BANK"]] },
    { rel: "pengemudi-kendaraan", tunggal: true, ket: "{a} mengemudikan {b}", pasangan: [
      ["PILOT", "PESAWAT"], ["NAKHODA", "KAPAL"], ["MASINIS", "KERETA API"], ["SOPIR", "MOBIL"], ["KUSIR", "DELMAN"]] },
    { rel: "bagian-keseluruhan", ket: "{a} adalah bagian dari {b}", pasangan: [
      ["RODA", "MOBIL"], ["HALAMAN", "BUKU"], ["ATAP", "RUMAH"], ["DAHAN", "POHON"], ["LAYAR", "PERAHU"],
      ["SENAR", "GITAR"], ["KELOPAK", "BUNGA"], ["TUTS", "PIANO"], ["SAYAP", "BURUNG"], ["PASAL", "UNDANG-UNDANG"]] },
    { rel: "bahan-produk", ket: "{a} adalah bahan untuk membuat {b}", pasangan: [
      ["KAYU", "MEJA"], ["TEPUNG", "ROTI"], ["KEDELAI", "TEMPE"], ["BENANG", "KAIN"], ["PASIR", "KACA"],
      ["TEBU", "GULA"], ["KULIT", "SEPATU"], ["TANAH LIAT", "GENTING"], ["SUSU", "KEJU"], ["KARET", "BAN"]] },
    { rel: "jenis-golongan", ket: "{a} termasuk golongan {b}", pasangan: [
      ["MAWAR", "BUNGA"], ["ELANG", "BURUNG"], ["JATI", "POHON"], ["BESI", "LOGAM"], ["PAUS", "MAMALIA"],
      ["BAYAM", "SAYURAN"], ["GITAR", "ALAT MUSIK"], ["BULU TANGKIS", "OLAHRAGA"], ["HIU", "IKAN"], ["KOBRA", "ULAR"]] },
    { rel: "besaran-alatukur", tunggal: true, ket: "{a} diukur dengan {b}", pasangan: [
      ["SUHU", "TERMOMETER"], ["TEKANAN UDARA", "BAROMETER"], ["GETARAN GEMPA", "SEISMOGRAF"], ["KELAJUAN", "SPIDOMETER"], ["MASSA", "NERACA"],
      ["KUAT ARUS LISTRIK", "AMPEREMETER"], ["KELEMBAPAN UDARA", "HIGROMETER"], ["TEGANGAN LISTRIK", "VOLTMETER"], ["KECEPATAN ANGIN", "ANEMOMETER"]] },
    { rel: "hewan-suara", tunggal: true, ket: "suara {a} disebut {b}", pasangan: [
      ["ANJING", "MENGGONGGONG"], ["KUCING", "MENGEONG"], ["KUDA", "MERINGKIK"], ["KAMBING", "MENGEMBIK"], ["SAPI", "MELENGUH"],
      ["HARIMAU", "MENGAUM"], ["AYAM JANTAN", "BERKOKOK"], ["ULAR", "MENDESIS"], ["BURUNG", "BERKICAU"]] },
    { rel: "pencipta-karya", ket: "{a} menghasilkan {b}", pasangan: [
      ["PELUKIS", "LUKISAN"], ["KOMPONIS", "LAGU"], ["PEMAHAT", "PATUNG"], ["PENYAIR", "PUISI"], ["SUTRADARA", "FILM"],
      ["NOVELIS", "NOVEL"], ["PENENUN", "KAIN TENUN"], ["PERANCANG BUSANA", "PAKAIAN"]] },
    { rel: "sebab-akibat", ket: "{a} menyebabkan {b}", pasangan: [
      ["KUMAN", "PENYAKIT"], ["GEMPA", "KERUSAKAN"], ["HUJAN LEBAT", "BANJIR"], ["KEMARAU", "KEKERINGAN"], ["BEGADANG", "MENGANTUK"],
      ["GESEKAN", "PANAS"], ["KELALAIAN", "KECELAKAAN"], ["LATIHAN", "MAHIR"]] },
    { rel: "antonim", simetris: true, ket: "{a} berlawanan makna dengan {b}", pasangan: [
      ["TINGGI", "RENDAH"], ["GELAP", "TERANG"], ["MAJU", "MUNDUR"], ["HULU", "HILIR"], ["AWAL", "AKHIR"],
      ["KASAR", "HALUS"], ["PASANG", "SURUT"], ["RAJIN", "MALAS"], ["BOROS", "HEMAT"], ["LANGKA", "MELIMPAH"]] },
    { rel: "sinonim", simetris: true, ket: "{a} bersinonim dengan {b}", pasangan: [
      ["PANDAI", "PINTAR"], ["CEPAT", "LEKAS"], ["INDAH", "ELOK"], ["BOHONG", "DUSTA"], ["BENGIS", "KEJAM"],
      ["LAPANG", "LUAS"], ["SENANG", "GEMBIRA"], ["MAKMUR", "SEJAHTERA"]] },
    { rel: "provinsi-ibukota", tunggal: true, ket: "ibu kota {a} adalah {b}", pasangan: [
      ["JAWA BARAT", "BANDUNG"], ["JAWA TENGAH", "SEMARANG"], ["JAWA TIMUR", "SURABAYA"], ["SUMATERA UTARA", "MEDAN"], ["SUMATERA BARAT", "PADANG"],
      ["SULAWESI SELATAN", "MAKASSAR"], ["BALI", "DENPASAR"], ["KALIMANTAN BARAT", "PONTIANAK"], ["MALUKU", "AMBON"], ["RIAU", "PEKANBARU"],
      ["ACEH", "BANDA ACEH"], ["SULAWESI UTARA", "MANADO"], ["NUSA TENGGARA TIMUR", "KUPANG"], ["NUSA TENGGARA BARAT", "MATARAM"], ["BANTEN", "SERANG"], ["PAPUA", "JAYAPURA"]] },
    { rel: "tingkatan", ket: "{b} adalah tingkatan yang lebih kuat daripada {a}", pasangan: [
      ["HANGAT", "PANAS"], ["SEJUK", "DINGIN"], ["REDUP", "GELAP"], ["GERIMIS", "HUJAN LEBAT"], ["BERJALAN", "BERLARI"],
      ["BERBISIK", "BERTERIAK"], ["BUKIT", "GUNUNG"], ["TERSENYUM", "TERTAWA"]] }
  ];

  T.silogisme = [
    { S: "peserta seleksi", A: "membawa kartu ujian", B: "diizinkan memasuki ruang ujian", G: "lulusan perguruan tinggi negeri", X: "pengantar peserta" },
    { S: "pegawai Dinas Kesehatan", A: "mengikuti apel pagi", B: "menerima arahan pimpinan", G: "warga Kelurahan Sukamaju", X: "tamu dinas" },
    { S: "auditor", A: "memiliki sertifikat keahlian", B: "berwenang menandatangani laporan pemeriksaan", G: "pegawai inspektorat", X: "pegawai magang" },
    { S: "dokter jaga", A: "hadir sebelum pukul 07.00", B: "mengikuti serah terima pasien", G: "lulusan universitas luar negeri", X: "petugas parkir" },
    { S: "pustakawan", A: "menguasai sistem katalog digital", B: "dapat melayani peminjaman daring", G: "pegawai perpustakaan daerah", X: "relawan baru" },
    { S: "pengemudi bus kota", A: "memiliki SIM B", B: "lulus uji kompetensi mengemudi", G: "anggota koperasi angkutan", X: "kernet" },
    { S: "penerima beasiswa", A: "memiliki IPK di atas 3,50", B: "berhak mengikuti program pertukaran pelajar", G: "mahasiswa fakultas teknik", X: "mahasiswa baru" },
    { S: "petugas loket", A: "mengenakan tanda pengenal", B: "tercatat dalam sistem kehadiran", G: "pegawai kontrak", X: "pengunjung" },
    { S: "atlet pelatnas", A: "menjalani tes kebugaran", B: "memperoleh catatan kesehatan resmi", G: "mahasiswa keolahragaan", X: "penonton" },
    { S: "guru penggerak", A: "mengikuti pelatihan kepemimpinan", B: "menyusun rencana aksi sekolah", G: "guru sekolah dasar", X: "tenaga administrasi sekolah" },
    { S: "pedagang pasar induk", A: "memiliki kartu retribusi", B: "terdaftar di dinas perdagangan", G: "warga pendatang", X: "pembeli" },
    { S: "relawan bencana", A: "mengikuti pelatihan pertolongan pertama", B: "mampu menangani korban luka ringan", G: "anggota karang taruna", X: "wartawan peliput" },
    { S: "penyuluh pertanian", A: "mengunjungi kelompok tani setiap pekan", B: "membuat laporan kunjungan lapangan", G: "sarjana pertanian", X: "pedagang pupuk" },
    { S: "operator pusat panggilan", A: "mencatat setiap pengaduan", B: "meneruskan pengaduan ke unit terkait", G: "pegawai baru", X: "petugas kebersihan" }
  ];

  T.implikasi = [
    { p: "hujan turun deras", np: "hujan tidak turun deras", q: "jalan protokol tergenang", nq: "jalan protokol tidak tergenang", r: "lalu lintas tersendat", nr: "lalu lintas tidak tersendat" },
    { p: "anggaran disetujui", np: "anggaran tidak disetujui", q: "pembangunan jembatan dimulai", nq: "pembangunan jembatan tidak dimulai", r: "tenaga kerja lokal direkrut", nr: "tenaga kerja lokal tidak direkrut" },
    { p: "listrik padam", np: "listrik tidak padam", q: "server kantor mati", nq: "server kantor tidak mati", r: "layanan daring terhenti", nr: "layanan daring tidak terhenti" },
    { p: "Rudi lulus SKD", np: "Rudi tidak lulus SKD", q: "Rudi mengikuti SKB", nq: "Rudi tidak mengikuti SKB", r: "Rudi mengajukan cuti kerja", nr: "Rudi tidak mengajukan cuti kerja" },
    { p: "harga pupuk naik", np: "harga pupuk tidak naik", q: "biaya tanam meningkat", nq: "biaya tanam tidak meningkat", r: "harga beras naik", nr: "harga beras tidak naik" },
    { p: "laporan diserahkan tepat waktu", np: "laporan tidak diserahkan tepat waktu", q: "verifikasi selesai pekan ini", nq: "verifikasi tidak selesai pekan ini", r: "dana tahap kedua dicairkan", nr: "dana tahap kedua tidak dicairkan" },
    { p: "kemarau berlangsung panjang", np: "kemarau tidak berlangsung panjang", q: "debit waduk menurun", nq: "debit waduk tidak menurun", r: "pasokan air irigasi dikurangi", nr: "pasokan air irigasi tidak dikurangi" },
    { p: "berkas pendaftaran lengkap", np: "berkas pendaftaran tidak lengkap", q: "pelamar lolos verifikasi administrasi", nq: "pelamar tidak lolos verifikasi administrasi", r: "pelamar memperoleh kartu ujian", nr: "pelamar tidak memperoleh kartu ujian" },
    { p: "cakupan vaksinasi mencapai target", np: "cakupan vaksinasi tidak mencapai target", q: "jumlah kasus menurun", nq: "jumlah kasus tidak menurun", r: "pembatasan kegiatan dicabut", nr: "pembatasan kegiatan tidak dicabut" },
    { p: "jaringan internet terputus", np: "jaringan internet tidak terputus", q: "rapat daring dibatalkan", nq: "rapat daring tidak dibatalkan", r: "pengambilan keputusan ditunda", nr: "pengambilan keputusan tidak ditunda" },
    { p: "nilai tukar rupiah melemah", np: "nilai tukar rupiah tidak melemah", q: "harga barang impor naik", nq: "harga barang impor tidak naik", r: "daya beli masyarakat turun", nr: "daya beli masyarakat tidak turun" },
    { p: "Sinta rajin membaca", np: "Sinta tidak rajin membaca", q: "kosakata Sinta bertambah", nq: "kosakata Sinta tidak bertambah", r: "kemampuan menulis Sinta meningkat", nr: "kemampuan menulis Sinta tidak meningkat" },
    { p: "kepala dinas hadir", np: "kepala dinas tidak hadir", q: "rapat pimpinan dilaksanakan", nq: "rapat pimpinan tidak dilaksanakan", r: "jadwal kunjungan lapangan ditetapkan", nr: "jadwal kunjungan lapangan tidak ditetapkan" },
    { p: "mesin antrean rusak", np: "mesin antrean tidak rusak", q: "nomor antrean dibagikan secara manual", nq: "nomor antrean tidak dibagikan secara manual", r: "waktu tunggu warga bertambah", nr: "waktu tunggu warga tidak bertambah" }
  ];

  T.induktif = [
    {
      latar: "Dinas Kependudukan mencatat hasil berikut.",
      kasus: "Kecamatan Sindangsari baru saja menerapkan antrean daring.", di: "di Kecamatan Sindangsari", h: "rata-rata waktu tunggu warga", arah: "berkurang", lawan: "bertambah",
      entitas: ["Kecamatan Sukamaju", "Kecamatan Mekarsari", "Kecamatan Wonorejo", "Kecamatan Tanjung", "Kecamatan Cempaka", "Kecamatan Margahayu"],
      amatan: "{e} menerapkan antrean daring dan rata-rata waktu tunggu warga di sana berkurang.",
      simpulan: "Penerapan antrean daring cenderung mengurangi waktu tunggu warga di kecamatan.",
      salah: ["Semua kecamatan di Indonesia pasti berhasil bila menerapkan antrean daring.", "Waktu tunggu berkurang karena jumlah pemohon layanan menurun.", "Antrean daring tidak berpengaruh terhadap waktu tunggu warga.", "Warga lebih menyukai layanan tatap muka daripada layanan daring.", "Kecamatan tanpa antrean daring pasti memiliki waktu tunggu yang lama."],
      kuat: "Kecamatan lain yang baru menerapkan antrean daring juga mencatat waktu tunggu yang lebih singkat.",
      lemah: "Pada periode yang sama, jumlah pemohon di kecamatan-kecamatan itu turun tajam karena libur panjang.",
      netral: ["Aplikasi antrean daring dikembangkan oleh tim teknologi informasi kabupaten.", "Sebagian warga mengakses antrean daring melalui ponsel.", "Kantor kecamatan buka pukul 08.00 setiap hari kerja.", "Ruang tunggu kantor kecamatan dicat ulang pada awal tahun."]
    },
    {
      latar: "Bagian kepegawaian membandingkan beberapa unit kerja.",
      kasus: "Pegawai Unit Kepegawaian baru saja mengikuti pelatihan aplikasi persuratan.", di: "di Unit Kepegawaian", h: "jumlah kesalahan input surat", arah: "menurun", lawan: "meningkat",
      entitas: ["Unit Perencanaan", "Unit Keuangan", "Unit Pengadaan", "Unit Arsip", "Unit Humas", "Unit Perizinan"],
      amatan: "Pegawai {e} mengikuti pelatihan aplikasi persuratan dan jumlah kesalahan input surat di unit itu menurun.",
      simpulan: "Pelatihan aplikasi persuratan cenderung menurunkan kesalahan input surat.",
      salah: ["Semua kesalahan kerja pegawai pasti hilang setelah mengikuti pelatihan.", "Kesalahan input menurun karena jumlah surat yang masuk berkurang.", "Pelatihan aplikasi persuratan tidak bermanfaat bagi unit kerja.", "Unit yang belum dilatih pasti selalu salah menginput surat.", "Pegawai lebih menyukai pelatihan tatap muka daripada pelatihan daring."],
      kuat: "Unit lain yang mengikuti pelatihan serupa pada bulan berikutnya juga mencatat penurunan kesalahan input.",
      lemah: "Pada waktu yang sama, aplikasi persuratan diperbarui dengan fitur pengecekan otomatis di semua unit.",
      netral: ["Pelatihan diselenggarakan di aula lantai tiga.", "Aplikasi persuratan dapat diakses melalui jaringan kantor.", "Setiap unit memiliki seorang pengelola arsip.", "Pelatihan berlangsung selama dua hari kerja."]
    },
    {
      latar: "Dinas Perhubungan mengamati beberapa ruas jalan.",
      kasus: "Jalan Veteran baru saja dipasangi lampu penerangan serupa.", di: "di Jalan Veteran", h: "angka kecelakaan malam hari", arah: "turun", lawan: "naik",
      entitas: ["Jalan Merdeka", "Jalan Diponegoro", "Jalan Kartini", "Jalan Sudirman", "Jalan Pahlawan", "Jalan Gajah Mada"],
      amatan: "Di {e} dipasang lampu penerangan baru dan angka kecelakaan malam hari di ruas itu turun.",
      simpulan: "Pemasangan lampu penerangan cenderung menurunkan angka kecelakaan malam hari.",
      salah: ["Kecelakaan malam hari pasti tidak akan terjadi lagi di jalan yang terang.", "Angka kecelakaan turun karena jumlah kendaraan yang melintas berkurang.", "Lampu penerangan tidak berkaitan dengan keselamatan pengendara.", "Semua kecelakaan lalu lintas disebabkan oleh jalan yang gelap.", "Pengendara lebih berhati-hati pada siang hari daripada malam hari."],
      kuat: "Ruas jalan lain yang kemudian dipasangi lampu serupa juga mengalami penurunan kecelakaan malam hari.",
      lemah: "Pada periode yang sama, ruas-ruas jalan tersebut ditutup sebagian pada malam hari karena perbaikan.",
      netral: ["Lampu penerangan yang dipasang menggunakan tenaga surya.", "Pemasangan lampu dikerjakan oleh kontraktor lokal.", "Ruas-ruas jalan tersebut berada di pusat kota.", "Lampu baru menyala otomatis menjelang petang."]
    },
    {
      latar: "Dinas Lingkungan Hidup mengumpulkan laporan dari beberapa kelurahan.",
      kasus: "Kelurahan Ngadirejo baru saja membentuk bank sampah.", di: "dari Kelurahan Ngadirejo", h: "volume sampah yang dikirim ke tempat pembuangan akhir", arah: "berkurang", lawan: "bertambah",
      entitas: ["Kelurahan Sidomulyo", "Kelurahan Karanganyar", "Kelurahan Tegalsari", "Kelurahan Kebonagung", "Kelurahan Purwosari", "Kelurahan Sumberejo"],
      amatan: "{e} membentuk bank sampah dan volume sampah yang dikirim ke tempat pembuangan akhir dari kelurahan itu berkurang.",
      simpulan: "Pembentukan bank sampah cenderung mengurangi volume sampah yang dikirim ke tempat pembuangan akhir.",
      salah: ["Kelurahan yang memiliki bank sampah pasti bebas dari masalah sampah.", "Volume sampah berkurang karena jumlah penduduk kelurahan menurun.", "Bank sampah tidak berpengaruh terhadap volume sampah kelurahan.", "Semua kelurahan tanpa bank sampah pasti menghasilkan sampah lebih banyak.", "Warga lebih memilih membakar sampah daripada memilahnya."],
      kuat: "Kelurahan lain yang baru membentuk bank sampah juga mengirim sampah lebih sedikit ke tempat pembuangan akhir.",
      lemah: "Pada periode yang sama, truk pengangkut sampah mogok sehingga pengiriman dari semua kelurahan berkurang.",
      netral: ["Bank sampah dikelola oleh pengurus rukun warga.", "Tempat pembuangan akhir berada di pinggir kota.", "Sampah diangkut dua kali dalam sepekan.", "Bank sampah buka setiap Sabtu pagi."]
    },
    {
      latar: "Dinas Pendidikan menerima laporan dari beberapa sekolah.",
      kasus: "SD Negeri 15 baru saja memulai program sarapan bersama.", di: "di SD Negeri 15", h: "konsentrasi belajar siswa pada jam pertama", arah: "meningkat", lawan: "menurun",
      entitas: ["SD Negeri 1", "SD Negeri 3", "SD Negeri 5", "SD Negeri 7", "SD Negeri 8", "SD Negeri 12"],
      amatan: "{e} menjalankan program sarapan bersama dan guru mencatat konsentrasi belajar siswa pada jam pertama meningkat.",
      simpulan: "Program sarapan bersama cenderung meningkatkan konsentrasi belajar siswa pada jam pertama.",
      salah: ["Semua siswa yang sarapan pasti memperoleh nilai ujian tertinggi.", "Konsentrasi meningkat karena jam pelajaran pertama dipersingkat.", "Sarapan tidak berhubungan dengan konsentrasi belajar siswa.", "Siswa yang tidak sarapan pasti tidak dapat mengikuti pelajaran.", "Siswa lebih menyukai pelajaran olahraga daripada matematika."],
      kuat: "Sekolah lain yang memulai program serupa juga melaporkan konsentrasi siswa yang lebih baik pada jam pertama.",
      lemah: "Pada periode yang sama, sekolah-sekolah itu mengurangi jumlah siswa per kelas menjadi separuhnya.",
      netral: ["Menu sarapan disiapkan oleh kantin sekolah.", "Jam pelajaran pertama dimulai pukul 07.00.", "Program sarapan dibiayai dana komite sekolah.", "Sekolah-sekolah tersebut berada di kecamatan yang sama."]
    },
    {
      latar: "Biro organisasi mengevaluasi beberapa kantor.",
      kasus: "Kantor Wilayah G baru saja menerapkan presensi digital.", di: "di Kantor Wilayah G", h: "tingkat keterlambatan pegawai", arah: "menurun", lawan: "meningkat",
      entitas: ["Kantor Wilayah A", "Kantor Wilayah B", "Kantor Wilayah C", "Kantor Wilayah D", "Kantor Wilayah E", "Kantor Wilayah F"],
      amatan: "{e} menerapkan presensi digital dan tingkat keterlambatan pegawai di kantor itu menurun.",
      simpulan: "Penerapan presensi digital cenderung menurunkan tingkat keterlambatan pegawai.",
      salah: ["Pegawai di kantor dengan presensi digital pasti tidak pernah terlambat.", "Keterlambatan menurun karena jam masuk kantor dimundurkan.", "Presensi digital tidak memengaruhi kedisiplinan pegawai.", "Semua kantor yang masih memakai presensi manual pasti tidak disiplin.", "Pegawai lebih menyukai bekerja dari rumah daripada di kantor."],
      kuat: "Kantor lain yang beralih ke presensi digital juga mencatat keterlambatan yang lebih rendah.",
      lemah: "Pada periode yang sama, jam masuk di kantor-kantor tersebut dimundurkan satu jam.",
      netral: ["Presensi digital menggunakan pemindai sidik jari.", "Data presensi direkap setiap akhir bulan.", "Kantor-kantor tersebut memiliki jumlah pegawai yang berbeda.", "Mesin presensi dipasang di pintu masuk utama."]
    },
    {
      latar: "Penyuluh pertanian mencatat hasil dari beberapa kelompok tani.",
      kasus: "Kelompok Tani Barokah baru saja beralih ke pupuk organik.", di: "di Kelompok Tani Barokah", h: "hasil panen padi", arah: "meningkat", lawan: "menurun",
      entitas: ["Kelompok Tani Subur", "Kelompok Tani Makmur", "Kelompok Tani Sejahtera", "Kelompok Tani Harapan", "Kelompok Tani Mandiri", "Kelompok Tani Lestari"],
      amatan: "{e} beralih ke pupuk organik dan hasil panen padinya meningkat pada musim tanam berikutnya.",
      simpulan: "Penggunaan pupuk organik cenderung meningkatkan hasil panen padi kelompok tani.",
      salah: ["Semua tanaman pasti tumbuh lebih baik dengan pupuk organik.", "Hasil panen meningkat karena luas lahan yang ditanami bertambah.", "Pupuk organik tidak berpengaruh terhadap hasil panen padi.", "Kelompok tani yang memakai pupuk kimia pasti gagal panen.", "Petani lebih menyukai menanam jagung daripada padi."],
      kuat: "Kelompok tani lain yang beralih ke pupuk organik juga memperoleh hasil panen yang lebih tinggi.",
      lemah: "Pada musim tanam itu curah hujan sangat ideal sehingga panen meningkat di hampir semua lahan.",
      netral: ["Pupuk organik dibuat dari kotoran ternak dan sisa tanaman.", "Kelompok tani tersebut berada di satu kabupaten.", "Panen padi dilakukan dua kali setahun.", "Penyuluh berkunjung setiap dua pekan."]
    },
    {
      latar: "Dinas Kesehatan memantau beberapa desa.",
      kasus: "Posyandu di Desa Girimulya kini kembali aktif setiap bulan.", di: "di Desa Girimulya", h: "jumlah balita dengan berat badan kurang", arah: "menurun", lawan: "meningkat",
      entitas: ["Desa Sukasari", "Desa Mulyajaya", "Desa Cibening", "Desa Karangsari", "Desa Sindangjaya", "Desa Bojongsari"],
      amatan: "Di {e} posyandu aktif setiap bulan dan jumlah balita dengan berat badan kurang di desa itu menurun.",
      simpulan: "Keaktifan posyandu cenderung menurunkan jumlah balita dengan berat badan kurang.",
      salah: ["Desa dengan posyandu aktif pasti tidak memiliki balita yang sakit.", "Jumlah balita berat badan kurang menurun karena jumlah balita berkurang.", "Kegiatan posyandu tidak berkaitan dengan gizi balita.", "Semua desa tanpa posyandu aktif pasti memiliki masalah gizi berat.", "Orang tua lebih memilih membawa anak ke rumah sakit daripada ke posyandu."],
      kuat: "Desa lain yang posyandunya kembali aktif juga mencatat penurunan balita dengan berat badan kurang.",
      lemah: "Pada periode yang sama, semua desa di kabupaten itu menerima bantuan makanan tambahan dari pemerintah pusat.",
      netral: ["Posyandu dilaksanakan di balai desa.", "Kader posyandu berjumlah lima orang di setiap desa.", "Penimbangan dilakukan pada pekan pertama.", "Desa-desa tersebut berada di daerah pegunungan."]
    },
    {
      latar: "Perpustakaan daerah mencatat data beberapa kelurahan.",
      kasus: "Di Kelurahan Cendana baru saja dibuka pojok baca.", di: "di Kelurahan Cendana", h: "jumlah peminjaman buku oleh anak-anak", arah: "meningkat", lawan: "menurun",
      entitas: ["Kelurahan Kenanga", "Kelurahan Melati", "Kelurahan Anggrek", "Kelurahan Dahlia", "Kelurahan Teratai", "Kelurahan Flamboyan"],
      amatan: "Di {e} dibuka pojok baca dan jumlah peminjaman buku oleh anak-anak di kelurahan itu meningkat.",
      simpulan: "Pembukaan pojok baca cenderung meningkatkan peminjaman buku oleh anak-anak.",
      salah: ["Semua anak di kelurahan itu pasti menjadi gemar membaca.", "Peminjaman meningkat karena jumlah anak di kelurahan bertambah.", "Pojok baca tidak memengaruhi minat baca anak-anak.", "Kelurahan tanpa pojok baca pasti tidak memiliki anak yang gemar membaca.", "Anak-anak lebih menyukai buku pelajaran daripada buku cerita."],
      kuat: "Kelurahan lain yang baru membuka pojok baca juga mencatat kenaikan peminjaman buku anak.",
      lemah: "Pada periode yang sama, sekolah-sekolah di kelurahan itu mewajibkan siswa meminjam buku setiap pekan.",
      netral: ["Pojok baca menempati ruang di kantor kelurahan.", "Koleksi pojok baca berasal dari sumbangan warga.", "Pojok baca buka pada sore hari.", "Perpustakaan daerah berada di pusat kota."]
    },
    {
      latar: "Dinas Pariwisata mengamati beberapa desa wisata.",
      kasus: "Desa Wisata Telaga Biru baru saja memasarkan paket wisatanya melalui media sosial.", di: "ke Desa Wisata Telaga Biru", h: "jumlah kunjungan wisatawan", arah: "meningkat", lawan: "menurun",
      entitas: ["Desa Wisata Lembah Hijau", "Desa Wisata Tirta Sari", "Desa Wisata Bukit Asri", "Desa Wisata Pantai Indah", "Desa Wisata Sawah Luhur", "Desa Wisata Gunung Sari"],
      amatan: "{e} memasarkan paket wisata melalui media sosial dan jumlah kunjungan wisatawan ke desa itu meningkat.",
      simpulan: "Pemasaran melalui media sosial cenderung meningkatkan kunjungan wisatawan ke desa wisata.",
      salah: ["Setiap desa pasti ramai dikunjungi bila memiliki akun media sosial.", "Kunjungan meningkat karena harga tiket masuk diturunkan.", "Media sosial tidak berpengaruh terhadap kunjungan wisatawan.", "Desa wisata yang tidak memakai media sosial pasti sepi pengunjung.", "Wisatawan lebih menyukai wisata pantai daripada wisata gunung."],
      kuat: "Desa wisata lain yang mulai memasarkan paketnya di media sosial juga mencatat kenaikan kunjungan.",
      lemah: "Pada periode yang sama, jalan tol baru dibuka sehingga perjalanan ke semua desa wisata itu jauh lebih singkat.",
      netral: ["Akun media sosial dikelola oleh pemuda desa.", "Desa wisata tersebut memiliki penginapan milik warga.", "Paket wisata mencakup makan siang.", "Wisatawan umumnya datang pada akhir pekan."]
    },
    {
      latar: "Bagian umum mencatat tagihan beberapa gedung kantor.",
      kasus: "Di Gedung G seluruh lampu baru saja diganti dengan lampu LED.", di: "di Gedung G", h: "tagihan listrik bulanan", arah: "turun", lawan: "naik",
      entitas: ["Gedung A", "Gedung B", "Gedung C", "Gedung D", "Gedung E", "Gedung F"],
      amatan: "Di {e} seluruh lampu diganti dengan lampu LED dan tagihan listrik bulanan gedung itu turun.",
      simpulan: "Penggantian lampu dengan LED cenderung menurunkan tagihan listrik gedung kantor.",
      salah: ["Semua gedung yang memakai lampu LED pasti tidak pernah boros listrik.", "Tagihan listrik turun karena jumlah pegawai di gedung itu berkurang.", "Jenis lampu tidak berpengaruh terhadap tagihan listrik.", "Gedung yang belum memakai lampu LED pasti memiliki tagihan paling tinggi.", "Pegawai lebih menyukai ruangan yang terang daripada ruangan yang redup."],
      kuat: "Gedung lain yang kemudian beralih ke lampu LED juga mencatat tagihan listrik yang lebih rendah.",
      lemah: "Pada periode yang sama, pendingin ruangan di gedung-gedung itu dimatikan karena sedang diperbaiki.",
      netral: ["Lampu LED dibeli melalui katalog elektronik.", "Gedung-gedung tersebut berada di kompleks perkantoran yang sama.", "Penggantian lampu dikerjakan pada akhir pekan.", "Tagihan listrik dibayar setiap tanggal 20."]
    },
    {
      latar: "Dinas Pendidikan menghimpun laporan dari beberapa sekolah menengah.",
      kasus: "SMP Negeri 17 baru saja mewajibkan kegiatan membaca 15 menit sebelum pelajaran dimulai.", di: "di SMP Negeri 17", h: "nilai pemahaman bacaan siswa", arah: "meningkat", lawan: "menurun",
      entitas: ["SMP Negeri 2", "SMP Negeri 4", "SMP Negeri 6", "SMP Negeri 9", "SMP Negeri 11", "SMP Negeri 14"],
      amatan: "{e} mewajibkan kegiatan membaca 15 menit sebelum pelajaran dimulai dan nilai pemahaman bacaan siswanya meningkat.",
      simpulan: "Kegiatan membaca 15 menit sebelum pelajaran cenderung meningkatkan nilai pemahaman bacaan siswa.",
      salah: ["Semua siswa yang membaca 15 menit setiap hari pasti menjadi juara kelas.", "Nilai meningkat karena soal tes pemahaman bacaan dibuat lebih mudah.", "Kegiatan membaca tidak berkaitan dengan pemahaman bacaan siswa.", "Sekolah tanpa kegiatan membaca pasti memiliki nilai pemahaman bacaan terendah.", "Siswa lebih menyukai buku cerita daripada buku pengetahuan."],
      kuat: "Sekolah lain yang memulai kegiatan serupa juga mencatat kenaikan nilai pemahaman bacaan.",
      lemah: "Pada periode yang sama, sekolah-sekolah itu mengganti tes pemahaman bacaan dengan tes yang jauh lebih mudah.",
      netral: ["Buku bacaan dipinjam dari perpustakaan sekolah.", "Kegiatan membaca dilakukan di dalam kelas.", "Sekolah-sekolah tersebut memulai pelajaran pukul 07.15.", "Setiap kelas memiliki rak buku sendiri."]
    },
    {
      latar: "Dinas Perdagangan mengamati beberapa pasar rakyat.",
      kasus: "Lapak di Pasar Senggol baru saja ditata ulang menurut jenis dagangan.", di: "di Pasar Senggol", h: "jumlah pengunjung", arah: "bertambah", lawan: "berkurang",
      entitas: ["Pasar Gede", "Pasar Kliwon", "Pasar Legi", "Pasar Pon", "Pasar Wage", "Pasar Baru"],
      amatan: "Lapak di {e} ditata ulang menurut jenis dagangan dan jumlah pengunjung pasar itu bertambah.",
      simpulan: "Penataan lapak menurut jenis dagangan cenderung menambah jumlah pengunjung pasar.",
      salah: ["Setiap pasar yang ditata ulang pasti menjadi pasar paling ramai di kota.", "Pengunjung bertambah karena harga semua barang diturunkan.", "Penataan lapak tidak berpengaruh terhadap jumlah pengunjung.", "Pasar yang belum ditata ulang pasti ditinggalkan pengunjung.", "Pengunjung lebih menyukai berbelanja pada pagi hari daripada sore hari."],
      kuat: "Pasar lain yang kemudian ditata dengan cara serupa juga mencatat kenaikan jumlah pengunjung.",
      lemah: "Pada periode yang sama, pasar swalayan terdekat tutup sehingga pembelinya beralih ke pasar-pasar itu.",
      netral: ["Penataan lapak dikerjakan oleh pengelola pasar.", "Pasar-pasar tersebut buka sejak pukul 05.00.", "Lapak sayur ditempatkan di sisi timur.", "Retribusi pasar dipungut setiap hari."]
    },
    {
      latar: "Dinas Kependudukan membandingkan beberapa desa.",
      kasus: "Petugas baru saja mendatangi Desa Karangtengah untuk perekaman KTP elektronik di balai desa.", di: "di Desa Karangtengah", h: "jumlah warga yang belum memiliki KTP elektronik", arah: "menurun", lawan: "meningkat",
      entitas: ["Desa Sumberagung", "Desa Tirtomulyo", "Desa Banjarsari", "Desa Kedungrejo", "Desa Wonosari", "Desa Ngadiluwih"],
      amatan: "Petugas mendatangi {e} untuk perekaman KTP elektronik di balai desa dan jumlah warga yang belum memiliki KTP di desa itu menurun.",
      simpulan: "Layanan perekaman keliling cenderung menurunkan jumlah warga yang belum memiliki KTP elektronik.",
      salah: ["Semua warga di desa yang didatangi petugas pasti sudah memiliki KTP elektronik.", "Jumlah warga tanpa KTP menurun karena banyak warga pindah ke kota.", "Layanan perekaman keliling tidak berpengaruh terhadap kepemilikan KTP.", "Desa yang tidak didatangi petugas pasti tidak memiliki warga ber-KTP.", "Warga lebih menyukai mengurus dokumen pada akhir pekan."],
      kuat: "Desa lain yang kemudian didatangi petugas perekaman juga mencatat penurunan jumlah warga tanpa KTP.",
      lemah: "Pada periode yang sama, kepemilikan KTP dijadikan syarat penerimaan bantuan sehingga warga di semua desa beramai-ramai mengurusnya.",
      netral: ["Perekaman dilakukan dengan perangkat portabel.", "Petugas datang menggunakan mobil dinas.", "Balai desa terletak di dekat lapangan.", "Perekaman berlangsung dari pagi hingga siang."]
    }
  ];

  /* disjungsi: dua kemungkinan (a, b) beserta ingkarannya, dan c = akibat bila b terjadi */
  T.disjungsi = [
    { a: "Dina berangkat naik kereta", na: "Dina tidak berangkat naik kereta", b: "Dina berangkat naik bus", nb: "Dina tidak berangkat naik bus", c: "Dina tiba setelah pukul 08.00", nc: "Dina tidak tiba setelah pukul 08.00" },
    { a: "rapat diadakan di aula", na: "rapat tidak diadakan di aula", b: "rapat diadakan di ruang sidang", nb: "rapat tidak diadakan di ruang sidang", c: "jumlah peserta dibatasi 20 orang", nc: "jumlah peserta tidak dibatasi 20 orang" },
    { a: "laporan dikirim melalui surel", na: "laporan tidak dikirim melalui surel", b: "laporan diserahkan langsung", nb: "laporan tidak diserahkan langsung", c: "laporan dicetak rangkap dua", nc: "laporan tidak dicetak rangkap dua" },
    { a: "Pak Harun mengambil cuti", na: "Pak Harun tidak mengambil cuti", b: "Pak Harun mengikuti pelatihan", nb: "Pak Harun tidak mengikuti pelatihan", c: "Pak Harun berada di luar kota", nc: "Pak Harun tidak berada di luar kota" },
    { a: "kunjungan lapangan dilakukan hari Senin", na: "kunjungan lapangan tidak dilakukan hari Senin", b: "kunjungan lapangan dilakukan hari Rabu", nb: "kunjungan lapangan tidak dilakukan hari Rabu", c: "rapat mingguan dipindahkan", nc: "rapat mingguan tidak dipindahkan" },
    { a: "arsip lama disimpan di gudang", na: "arsip lama tidak disimpan di gudang", b: "arsip lama dialihmediakan", nb: "arsip lama tidak dialihmediakan", c: "ruang arsip dikosongkan", nc: "ruang arsip tidak dikosongkan" },
    { a: "tim memilih rancangan pertama", na: "tim tidak memilih rancangan pertama", b: "tim memilih rancangan kedua", nb: "tim tidak memilih rancangan kedua", c: "anggaran direvisi", nc: "anggaran tidak direvisi" },
    { a: "Bu Ratna memimpin apel pagi", na: "Bu Ratna tidak memimpin apel pagi", b: "Bu Ratna menghadiri rapat di provinsi", nb: "Bu Ratna tidak menghadiri rapat di provinsi", c: "apel pagi dipimpin wakilnya", nc: "apel pagi tidak dipimpin wakilnya" },
    { a: "pelatihan diadakan secara daring", na: "pelatihan tidak diadakan secara daring", b: "pelatihan diadakan secara tatap muka", nb: "pelatihan tidak diadakan secara tatap muka", c: "peserta membawa laptop sendiri", nc: "peserta tidak membawa laptop sendiri" },
    { a: "Yoga mendaftar formasi analis", na: "Yoga tidak mendaftar formasi analis", b: "Yoga mendaftar formasi auditor", nb: "Yoga tidak mendaftar formasi auditor", c: "Yoga melampirkan sertifikat akuntansi", nc: "Yoga tidak melampirkan sertifikat akuntansi" },
    { a: "bantuan disalurkan melalui rekening", na: "bantuan tidak disalurkan melalui rekening", b: "bantuan disalurkan melalui kantor pos", nb: "bantuan tidak disalurkan melalui kantor pos", c: "penerima membawa surat undangan", nc: "penerima tidak membawa surat undangan" },
    { a: "Sari ditempatkan di bagian keuangan", na: "Sari tidak ditempatkan di bagian keuangan", b: "Sari ditempatkan di bagian perencanaan", nb: "Sari tidak ditempatkan di bagian perencanaan", c: "Sari mengikuti orientasi penyusunan program", nc: "Sari tidak mengikuti orientasi penyusunan program" }
  ];
})(typeof window !== "undefined" ? window : globalThis);
