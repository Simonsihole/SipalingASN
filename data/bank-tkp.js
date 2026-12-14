/* ==========================================================================
   BANK SOAL TKP (Tes Karakteristik Pribadi)
   --------------------------------------------------------------------------
   Berkas ini boleh disunting langsung. Tidak perlu build ulang: simpan berkas,
   lalu muat ulang halaman.

   Format satu soal:
     {
       id:    "tkp-pel-017",        // unik; awalan pel/jej/sos/tik/pro/rad + nomor urut
       sub:   "TKP",                // selalu "TKP"
       topic: "pelayanan",          // pelayanan | jejaring | sosbud | tik | profesional | antiradikal
       q:     "Teks situasi …",     // diakhiri "Sikap Anda adalah …" atau "Yang Anda lakukan …"
       opts:  ["…","…","…","…","…"], // tepat 5 pilihan, TANPA huruf A–E (urutan diacak otomatis)
       w:     [3, 5, 1, 4, 2],      // bobot tiap pilihan, sejajar dengan opts; memakai 1–5 masing-masing sekali
       exp:   "Pembahasan …"        // rujuk pilihan lewat isinya, bukan lewat hurufnya
     },

   Arti bobot: 5 = respons terbaik … 1 = respons paling lemah. Tidak ada jawaban
   bernilai 0 selain soal yang dikosongkan.

   Topik: pelayanan = pelayanan publik, jejaring = jejaring kerja,
   sosbud = sosial budaya, tik = teknologi informasi dan komunikasi,
   profesional = profesionalisme, antiradikal = anti radikalisme.

   Gunakan kutip ganda untuk teks. Kutipan di dalam teks memakai “ ” atau ' '.
   ========================================================================== */
CPNS.bank.add([
  /* ── PELAYANAN PUBLIK ── */
  {
    id: "tkp-pel-001", sub: "TKP", topic: "pelayanan",
    q: "Anda bertugas di loket perekaman KTP elektronik. Lima menit sebelum loket tutup, seorang warga lanjut usia datang dari desa yang jaraknya dua jam perjalanan dengan berkas yang sudah lengkap. Sikap Anda adalah …",
    opts: [
      "Memberinya nomor antrean prioritas untuk esok pagi supaya ia tidak perlu mengantre lagi dari awal.",
      "Melayaninya sampai selesai karena berkasnya lengkap, lalu melapor kepada atasan bahwa loket tutup terlambat.",
      "Menutup loket sesuai jadwal karena aturan jam layanan berlaku sama bagi semua pemohon tanpa kecuali.",
      "Menerima berkasnya hari itu juga, lalu memintanya kembali esok hari untuk mengambil hasilnya agar loket tetap dapat ditutup tepat waktu.",
      "Menjelaskan jam layanan dengan sopan dan memintanya datang kembali besok lebih awal agar pasti terlayani."
    ],
    w: [3, 5, 1, 4, 2],
    exp: "Mengukur orientasi pada kepuasan masyarakat. Melayani hingga tuntas lalu melapor kepada atasan menyelesaikan kebutuhan warga tanpa menyembunyikan penyimpangan jam layanan; menutup loket begitu saja mengabaikan kondisi warga yang sudah menempuh perjalanan jauh."
  },
  {
    id: "tkp-pel-002", sub: "TKP", topic: "pelayanan",
    q: "Seorang warga mendatangi meja Anda dengan suara keras karena berkasnya ditolak rekan Anda kemarin tanpa penjelasan yang ia pahami. Antrean di belakangnya cukup panjang. Yang Anda lakukan …",
    opts: [
      "Menyerahkan penanganannya kepada atasan karena warga tersebut sudah terlanjur emosi dan dikhawatirkan mengganggu pemohon lain di ruang layanan.",
      "Memintanya tenang lebih dulu, kemudian mengarahkannya kepada petugas yang kemarin menangani berkasnya agar penjelasannya utuh.",
      "Menegaskan bahwa penolakan kemarin sudah sesuai prosedur dan memintanya tidak bersuara keras di ruang layanan.",
      "Mendengarkan keluhannya, meminta maaf atas ketidaknyamanannya, lalu menjelaskan kekurangan berkas dan cara melengkapinya.",
      "Memeriksa berkasnya dan menjelaskan kekurangannya secara singkat agar pemohon lain di antrean tidak ikut tertunda."
    ],
    w: [2, 3, 1, 5, 4],
    exp: "Mengukur kemampuan menangani keluhan. Mendengarkan, meminta maaf, lalu memberi penjelasan dan jalan keluar meredakan emosi sekaligus menuntaskan masalahnya; berlindung di balik prosedur sambil menegur warga hanya memperbesar kekecewaan."
  },
  {
    id: "tkp-pel-003", sub: "TKP", topic: "pelayanan",
    q: "Izin usaha seorang pemohon selesai lebih cepat dari perkiraannya. Saat mengambil dokumen, ia menyodorkan amplop berisi uang sebagai ucapan terima kasih. Sikap Anda adalah …",
    opts: [
      "Menolaknya dengan sopan, menjelaskan bahwa layanan gratis, dan menyarankan ia mengisi survei kepuasan.",
      "Menerimanya karena pemberian itu tidak pernah Anda minta, diberikan setelah seluruh pekerjaan selesai, dan tidak memengaruhi keputusan apa pun.",
      "Menerimanya agar pemohon tidak tersinggung, lalu melaporkan dan menyerahkannya kepada unit pengendalian gratifikasi.",
      "Meminta pemohon menyerahkannya kepada atasan saja agar Anda tidak terlibat dalam urusan pemberian itu.",
      "Menolak amplop itu dengan halus dan mengatakan bahwa menyelesaikan permohonannya memang sudah menjadi tugas Anda."
    ],
    w: [5, 1, 3, 2, 4],
    exp: "Mengukur integritas dalam pelayanan. Menolak sambil menjelaskan aturan dan memberi saluran apresiasi yang sah menjaga layanan tetap bersih tanpa menyinggung pemohon; menerima pemberian yang berkaitan dengan jabatan tergolong gratifikasi."
  },
  {
    id: "tkp-pel-004", sub: "TKP", topic: "pelayanan",
    q: "Loket layanan kantor Anda berada di lantai dua dan gedung belum memiliki lift. Petugas keamanan mengabarkan ada pemohon berkursi roda yang menunggu di lantai dasar. Yang Anda lakukan …",
    opts: [
      "Turun menemuinya dan melayani di lantai dasar sampai urusannya selesai, kemudian kembali bertugas di loket.",
      "Menyarankan agar pengurusannya diwakilkan kepada anggota keluarga dengan membawa surat kuasa pada hari lain.",
      "Meminta petugas keamanan membawakan berkasnya ke lantai dua untuk Anda proses, lalu mengantarkan hasilnya kembali.",
      "Menyampaikan bahwa loket hanya tersedia di lantai dua dan menunggu sampai ia menemukan cara untuk naik.",
      "Turun melayaninya di lantai dasar sampai tuntas, lalu mengusulkan kepada pimpinan penyediaan titik layanan yang ramah disabilitas."
    ],
    w: [4, 2, 3, 1, 5],
    exp: "Mengukur kepedulian terhadap kelompok rentan. Mendatangi pemohon lalu mengusulkan perbaikan fasilitas menyelesaikan kebutuhan saat itu sekaligus akar masalahnya; bertahan pada lokasi loket berarti menutup akses layanan bagi penyandang disabilitas."
  },
  {
    id: "tkp-pel-005", sub: "TKP", topic: "pelayanan",
    q: "Antrean layanan sedang panjang ketika seorang pemohon menghampiri meja Anda, menyebut dirinya kerabat seorang pejabat, dan meminta didahulukan. Sikap Anda adalah …",
    opts: [
      "Mendahulukannya setelah dua atau tiga antrean berikutnya agar tidak terlalu mencolok bagi pemohon lain.",
      "Memintanya dengan sopan untuk tetap mengambil nomor antrean dan menunggu giliran seperti pemohon lainnya.",
      "Menjelaskan dengan sopan bahwa semua pemohon dilayani sesuai nomor antrean dan menawarkan layanan daring.",
      "Mendahulukannya saat itu juga untuk menghindari masalah dengan pejabat yang disebutnya sebagai kerabat.",
      "Memintanya menunggu sebentar, lalu menanyakan kepada atasan apakah kerabat pejabat seperti dirinya boleh didahulukan dari antrean yang ada."
    ],
    w: [2, 4, 5, 1, 3],
    exp: "Mengukur keadilan dalam pelayanan. Menjelaskan aturan antrean dengan sopan sambil menawarkan alternatif yang sah menjaga kesetaraan tanpa merusak hubungan; mendahulukan karena kedekatan dengan pejabat merugikan pemohon lain yang tertib."
  },
  {
    id: "tkp-pel-006", sub: "TKP", topic: "pelayanan",
    q: "Seorang warga dari desa terpencil mengajukan permohonan, tetapi surat pengantar dari kelurahan belum ia bawa. Syarat lainnya lengkap. Yang Anda lakukan …",
    opts: [
      "Memeriksa apakah dokumen itu dapat disusulkan melalui kanal resmi, lalu memproses berkasnya sejauh yang diizinkan aturan.",
      "Menjelaskan kekurangannya secara lisan dan memintanya kembali lagi setelah seluruh berkasnya lengkap.",
      "Memproses berkasnya sampai selesai tanpa dokumen itu karena kasihan ia sudah datang dari tempat yang jauh.",
      "Mencatat berkas yang sudah lengkap dan memberinya daftar tertulis kekurangan beserta contohnya agar kunjungan berikutnya langsung tuntas.",
      "Mengembalikan berkasnya dan menyarankan ia bertanya sendiri kepada pihak kelurahan mengenai syarat tersebut."
    ],
    w: [5, 3, 1, 4, 2],
    exp: "Mengukur orientasi solusi dalam batas aturan. Mencari cara penyusulan yang sah meringankan warga tanpa melanggar ketentuan; memproses berkas tanpa syarat wajib melanggar standar layanan dan berisiko merugikan warga itu sendiri di kemudian hari."
  },
  {
    id: "tkp-pel-007", sub: "TKP", topic: "pelayanan",
    q: "Anda mengelola akun media sosial resmi instansi. Seorang warga menulis komentar bernada kasar tentang lambatnya layanan yang ia alami. Yang Anda lakukan …",
    opts: [
      "Membalas dengan permohonan maaf atas pengalaman yang ia alami dan meneruskan keluhan tersebut kepada unit yang menangani layanannya.",
      "Menyembunyikan komentar itu dari tampilan publik agar tidak memengaruhi citra instansi di mata warganet.",
      "Membalas dengan sopan, meminta rinciannya lewat pesan pribadi, lalu meneruskannya ke unit terkait dan mengabarkan hasilnya.",
      "Membiarkannya lebih dulu sambil menunggu arahan pimpinan, karena tanggapan atas nama instansi tidak boleh disampaikan secara gegabah.",
      "Membalas dengan tautan prosedur pengaduan resmi agar ia menyampaikan keluhannya melalui jalur tersebut."
    ],
    w: [4, 1, 5, 2, 3],
    exp: "Mengukur ketanggapan terhadap pengaduan. Merespons, menindaklanjuti, dan memberi kabar balik menunjukkan keluhan benar-benar ditangani; menyembunyikan komentar menghilangkan masukan dan menurunkan kepercayaan publik."
  },
  {
    id: "tkp-pel-008", sub: "TKP", topic: "pelayanan",
    q: "Anda bertugas di bagian pendaftaran rumah sakit daerah. Seorang pasien yang tampak lemah datang diantar keluarganya, tetapi kartu jaminan kesehatannya tertinggal dan keluarganya kebingungan. Yang Anda lakukan …",
    opts: [
      "Mendaftarkannya sebagai pasien umum untuk sementara dan meminta keluarga menyusulkan kartu jaminannya ke loket secepat mungkin.",
      "Mengarahkan keluarga ke bagian informasi untuk menanyakan prosedur bagi pasien yang datang tanpa kartu jaminan.",
      "Menjelaskan syarat administrasi kepada keluarga dan meminta mereka melengkapinya agar pendaftaran dapat diproses.",
      "Menunda pendaftaran sampai dokumen penjaminan dapat ditunjukkan agar tidak timbul masalah tagihan bagi keluarga maupun rumah sakit di kemudian hari.",
      "Memastikan pasien segera diperiksa tenaga medis, lalu membantu keluarganya mengurus administrasi dan pilihan penjaminan."
    ],
    w: [4, 2, 3, 1, 5],
    exp: "Mengukur kemampuan mendahulukan kebutuhan paling mendesak. Keselamatan pasien didahulukan, sementara administrasi dibantu penyelesaiannya; menunda pendaftaran karena dokumen membahayakan pasien."
  },
  {
    id: "tkp-pel-009", sub: "TKP", topic: "pelayanan",
    q: "Seorang pemohon di loket Anda mengaku tidak bisa membaca dan menulis, padahal ia harus mengisi formulir dua halaman. Sikap Anda adalah …",
    opts: [
      "Meminta pemohon lain yang sedang menunggu giliran untuk membantunya mengisi formulir, sementara Anda melayani antrean berikutnya.",
      "Mengisikan formulir sambil membacakan setiap isiannya, memastikan ia paham, lalu memintanya membubuhkan cap jempol.",
      "Memintanya datang kembali lain hari bersama anggota keluarga atau kenalan yang bisa menulis.",
      "Membantu mengisikan formulirnya dengan cepat berdasarkan dokumen yang ia bawa agar antrean di belakangnya tetap lancar.",
      "Mengarahkannya ke meja informasi karena membantu pengisian formulir bukan bagian dari tugas loket."
    ],
    w: [3, 5, 1, 4, 2],
    exp: "Mengukur empati dan ketelitian melayani warga rentan. Mengisikan sambil membacakan menjamin warga memahami apa yang ia setujui; menyuruhnya pulang menambah beban warga yang justru paling membutuhkan bantuan."
  },
  {
    id: "tkp-pel-010", sub: "TKP", topic: "pelayanan",
    q: "Instansi Anda mulai mengalihkan layanan ke aplikasi daring. Banyak warga lanjut usia tetap datang ke kantor karena tidak mampu menggunakannya. Yang Anda lakukan …",
    opts: [
      "Melayani mereka secara manual seperti biasa tanpa perlu mengenalkan aplikasi yang menyulitkan itu.",
      "Membagikan brosur panduan penggunaan aplikasi kepada setiap warga lanjut usia yang datang ke kantor.",
      "Meminta mereka belajar memakai aplikasi dari keluarganya karena layanan manual akan segera dihentikan.",
      "Mengusulkan pojok bantuan di kantor, mendampingi warga yang kesulitan, dan mencatat kendala mereka sebagai masukan perbaikan aplikasi.",
      "Mendampingi satu per satu warga yang datang untuk mengisi permohonannya melalui aplikasi di ponsel mereka."
    ],
    w: [2, 3, 1, 5, 4],
    exp: "Mengukur orientasi pada kebutuhan pengguna layanan. Pendampingan yang terorganisasi disertai umpan balik membantu warga sekaligus memperbaiki sistem; memaksa warga belajar sendiri membuat kelompok lansia tersisih dari layanan."
  },
  {
    id: "tkp-pel-011", sub: "TKP", topic: "pelayanan",
    q: "Saat merapikan arsip, Anda menemukan salah ketik nama pada dokumen yang kemarin Anda terbitkan dan sudah dibawa pulang oleh pemohon. Pemohon belum menyadarinya. Yang Anda lakukan …",
    opts: [
      "Menyiapkan dokumen perbaikan hari itu juga dan menyimpannya di loket, sehingga langsung dapat ditukar begitu pemohon datang menanyakannya.",
      "Membiarkannya karena salah ketik kecil seperti itu jarang menimbulkan masalah bagi pemohon dalam pemakaian sehari-hari.",
      "Menghubungi pemohon, meminta maaf, dan menyiapkan dokumen perbaikan sehingga ia cukup datang sekali untuk menukarnya.",
      "Mencatat kesalahan itu di buku kendali dan memperbaikinya bila kelak pemohon datang mengajukan keberatan.",
      "Melaporkan kesalahan itu kepada atasan dan menunggu arahan mengenai langkah yang harus diambil terhadap dokumen tersebut."
    ],
    w: [4, 1, 5, 2, 3],
    exp: "Mengukur tanggung jawab atas mutu layanan. Menghubungi pemohon lebih dulu dan menyiapkan perbaikan mencegah kerugian sebelum terjadi; membiarkan kesalahan nama dapat menyulitkan pemohon saat dokumen itu dipakai."
  },
  {
    id: "tkp-pel-012", sub: "TKP", topic: "pelayanan",
    q: "Pada jam istirahat hanya Anda yang berada di ruang layanan. Seorang warga datang meminta legalisasi dokumen untuk pendaftaran yang ditutup sore ini. Sikap Anda adalah …",
    opts: [
      "Melayaninya saat itu juga karena keperluannya mendesak, lalu melanjutkan istirahat setelah urusannya selesai.",
      "Menerima berkasnya dan memprosesnya paling awal begitu jam istirahat berakhir agar dokumen itu masih sempat ia pakai.",
      "Menyarankannya mencari petugas lain yang mungkin sudah selesai beristirahat, karena jam istirahat Anda sendiri baru saja dimulai.",
      "Memintanya menunggu di ruang tunggu sampai jam istirahat selesai sesuai jadwal layanan yang berlaku.",
      "Menjelaskan bahwa di luar jam layanan tidak ada berkas yang dapat diterima oleh petugas mana pun."
    ],
    w: [5, 4, 2, 3, 1],
    exp: "Mengukur kesediaan mendahulukan kebutuhan mendesak masyarakat. Melayani segera mencegah warga kehilangan kesempatan mendaftar; menolak dengan alasan jam layanan mengabaikan kebutuhan yang masih mampu Anda bantu."
  },
  {
    id: "tkp-pel-013", sub: "TKP", topic: "pelayanan",
    q: "Seorang warga datang ke kantor kecamatan tempat Anda bekerja untuk mengurus sertifikat tanah, padahal urusan itu merupakan kewenangan kantor pertanahan. Yang Anda lakukan …",
    opts: [
      "Menjelaskan bahwa urusan itu ditangani kantor pertanahan dan memberitahukan alamat kantornya.",
      "Menerima berkasnya lebih dulu agar ia tidak kecewa sudah datang jauh-jauh, lalu mengembalikannya ketika ia datang lagi.",
      "Menyarankannya mencari informasi lengkap di situs resmi instansi yang berwenang menangani urusan pertanahan itu.",
      "Menjelaskan instansi yang berwenang serta menuliskan alamat, syarat, dan kontak yang perlu ia siapkan.",
      "Mengatakan dengan sopan bahwa urusan tersebut bukan kewenangan kantor kecamatan tempat Anda bekerja."
    ],
    w: [4, 1, 3, 5, 2],
    exp: "Mengukur kepedulian meski di luar kewenangan. Memberi arahan lengkap menghemat waktu dan biaya warga; menerima berkas yang tidak dapat diproses memberi harapan palsu dan menunda urusannya."
  },
  {
    id: "tkp-pel-014", sub: "TKP", topic: "pelayanan",
    q: "Hasil survei kepuasan menunjukkan nilai unit layanan Anda turun karena waktu tunggu yang lama. Anda adalah staf pelaksana di unit tersebut. Yang Anda lakukan …",
    opts: [
      "Menunggu arahan pimpinan mengenai langkah perbaikan yang harus dilakukan oleh setiap petugas di unit layanan.",
      "Menelusuri tahap yang paling memperlambat layanan, lalu mengajukan usul perbaikan konkret kepada atasan.",
      "Mempercepat pekerjaan di meja Anda sendiri agar waktu tunggu pemohon yang Anda layani berkurang.",
      "Menganggap hasil itu wajar karena jumlah pemohon memang sedang meningkat dibanding tahun lalu.",
      "Menyampaikan hasil survei itu kepada rekan-rekan dalam obrolan sehari-hari agar semua lebih memperhatikan waktu layanan."
    ],
    w: [2, 5, 4, 1, 3],
    exp: "Mengukur inisiatif memperbaiki mutu layanan. Mencari penyebab lalu mengusulkan perbaikan menyasar akar masalah, bukan hanya gejalanya; menganggap penurunan itu wajar berarti menolak belajar dari masukan masyarakat."
  },
  {
    id: "tkp-pel-015", sub: "TKP", topic: "pelayanan",
    q: "Seorang pemohon lanjut usia hanya lancar berbahasa daerah yang tidak Anda kuasai dan tampak tidak memahami penjelasan Anda. Yang Anda lakukan …",
    opts: [
      "Memintanya datang kembali pada hari lain bersama anggota keluarga yang lancar berbahasa Indonesia.",
      "Memberinya brosur persyaratan untuk dibaca di rumah bersama anggota keluarganya yang lebih paham.",
      "Melayani seperlunya, lalu beralih ke pemohon berikutnya agar antrean di loket tidak semakin menumpuk.",
      "Berbicara perlahan dengan bahasa Indonesia yang sederhana, mengulanginya, dan memakai bantuan isyarat sampai ia terlihat mengerti.",
      "Mencari rekan yang menguasai bahasa itu untuk membantu menerjemahkan, sambil menunjukkan contoh formulir agar ia paham."
    ],
    w: [2, 3, 1, 4, 5],
    exp: "Mengukur upaya memastikan layanan dipahami. Menghadirkan penerjemah dan alat bantu membuat informasi benar-benar sampai; melayani sekadarnya membuat pemohon pulang tanpa mengerti apa yang harus ia lakukan."
  },
  {
    id: "tkp-pel-016", sub: "TKP", topic: "pelayanan",
    q: "Seorang warga mengeluh kepada Anda karena dimintai sejumlah uang oleh orang yang menawarkan jasa pengurusan di halaman kantor, padahal layanan tersebut gratis. Yang Anda lakukan …",
    opts: [
      "Menjelaskan ketentuan biaya resmi kepadanya dan membantunya mengurus keperluannya langsung di loket sampai selesai tanpa perantara.",
      "Mengingatkannya agar lain kali langsung menuju loket dan tidak lagi memakai jasa perantara yang menawarkan diri di halaman kantor.",
      "Menyarankannya menyampaikan pengaduan tertulis melalui kotak saran yang tersedia di ruang tunggu.",
      "Menganggapnya urusan pribadi warga dengan orang itu karena kejadiannya berlangsung di luar loket.",
      "Menjelaskan bahwa layanan resmi gratis, membantu urusannya di loket, dan melaporkan praktik percaloan itu kepada atasan."
    ],
    w: [4, 2, 3, 1, 5],
    exp: "Mengukur komitmen terhadap layanan yang bersih. Membantu warga sekaligus melaporkan percaloan melindungi pemohon berikutnya; menganggapnya urusan di luar loket membiarkan pungutan liar terus merugikan masyarakat."
  },

  /* ── JEJARING KERJA ── */
  {
    id: "tkp-jej-001", sub: "TKP", topic: "jejaring",
    q: "Anda baru dipindahkan ke unit kerja baru dan belum mengenal siapa pun. Pekerjaan Anda memerlukan data rutin dari tiga bagian lain. Yang Anda lakukan …",
    opts: [
      "Meminta atasan mengenalkan Anda kepada bagian-bagian yang datanya diperlukan untuk pekerjaan Anda.",
      "Memperkenalkan diri ke bagian-bagian terkait, memahami alur kerja mereka, dan menyepakati cara bertukar data.",
      "Mengerjakan dengan data seadanya lebih dulu agar tidak merepotkan bagian lain yang belum Anda kenal dan sedang sibuk dengan tugasnya.",
      "Memperkenalkan diri kepada petugas bagian lain pada saat Anda mulai membutuhkan data dari mereka.",
      "Mengirim permintaan data melalui surat resmi kepada setiap bagian dan menunggu balasannya sesuai alur persuratan."
    ],
    w: [3, 5, 1, 4, 2],
    exp: "Mengukur inisiatif membangun hubungan kerja. Berkenalan lebih dulu dan menyepakati mekanisme pertukaran data menciptakan kerja sama yang berkelanjutan; bekerja dengan data seadanya mengorbankan mutu hasil demi menghindari interaksi."
  },
  {
    id: "tkp-jej-002", sub: "TKP", topic: "jejaring",
    q: "Dalam rapat lintas instansi, perwakilan instansi lain menolak usul Anda dengan nada tinggi di hadapan peserta rapat. Sikap Anda adalah …",
    opts: [
      "Membalas dengan nada yang sama tegasnya agar instansi Anda tidak dipandang lemah oleh para peserta rapat yang lain.",
      "Meminta pemimpin rapat menengahi perbedaan pendapat tersebut agar pembahasan dapat dilanjutkan ke agenda berikutnya tanpa berlarut.",
      "Tetap tenang, menanyakan keberatannya secara rinci, lalu mencari titik temu bagi kepentingan kedua instansi.",
      "Menjelaskan kembali usul Anda dengan data pendukung agar ia dan peserta lain memahami maksudnya.",
      "Menarik usul Anda untuk sementara agar suasana rapat tidak menjadi semakin tegang di hadapan peserta lain."
    ],
    w: [1, 3, 5, 4, 2],
    exp: "Mengukur kemampuan menjaga hubungan saat berbeda pendapat. Menggali keberatan dan mencari titik temu mempertahankan substansi sekaligus kemitraan; membalas dengan nada tinggi merusak kerja sama antarinstansi."
  },
  {
    id: "tkp-jej-003", sub: "TKP", topic: "jejaring",
    q: "Rekan dari unit lain berulang kali terlambat mengirim data yang menjadi bahan laporan bulanan Anda, sehingga laporan Anda ikut terlambat. Yang Anda lakukan …",
    opts: [
      "Menemuinya untuk memahami kendalanya, lalu menyepakati jadwal dan format pengiriman yang realistis bagi kedua pihak.",
      "Mencantumkan dalam laporan bulanan bahwa keterlambatan disebabkan oleh unit yang bertugas mengirim data.",
      "Menyampaikan keterlambatan itu kepada atasan agar dikoordinasikan dengan pimpinan unit tersebut.",
      "Menyesuaikan jadwal penyusunan laporan Anda dengan kebiasaannya mengirim data agar tidak perlu menagih terus.",
      "Mengingatkannya melalui pesan beberapa hari sebelum tenggat setiap kali data tersebut Anda butuhkan untuk menyusun laporan bulanan."
    ],
    w: [5, 1, 3, 2, 4],
    exp: "Mengukur kemampuan mengelola hubungan kerja antarunit. Memahami kendala lalu membuat kesepakatan menyelesaikan penyebabnya; menyalahkan unit lain dalam laporan merusak hubungan tanpa memperbaiki apa pun."
  },
  {
    id: "tkp-jej-004", sub: "TKP", topic: "jejaring",
    q: "Anda memperoleh informasi tentang pelatihan gratis yang sangat relevan bagi seluruh anggota tim, dengan kuota terbatas. Yang Anda lakukan …",
    opts: [
      "Memberitahukannya kepada beberapa rekan yang dekat dengan Anda dan menurut Anda paling membutuhkan pelatihan tersebut.",
      "Mendaftar lebih dulu untuk mengamankan tempat, lalu membagikan informasinya kepada rekan-rekan bila kuota pelatihan masih tersisa.",
      "Membagikan informasi pelatihan itu di grup kerja tim agar siapa pun yang berminat dapat mendaftar.",
      "Membagikannya kepada seluruh tim beserta cara mendaftar dan menawarkan diri mengoordinasikan pendaftaran bersama.",
      "Mengikutinya sendiri agar memiliki keunggulan kompetensi dibanding rekan lain dalam penilaian kinerja."
    ],
    w: [3, 2, 4, 5, 1],
    exp: "Mengukur kesediaan berbagi informasi. Menyebarkan kepada semua dan membantu pendaftaran memperkuat tim secara keseluruhan; menyimpan informasi demi keunggulan pribadi melemahkan kepercayaan dalam tim."
  },
  {
    id: "tkp-jej-005", sub: "TKP", topic: "jejaring",
    q: "Anda ditunjuk menjadi narahubung kerja sama dengan sebuah lembaga swadaya masyarakat yang selama ini kerap mengkritik instansi Anda. Yang Anda lakukan …",
    opts: [
      "Menjalin komunikasi secara formal dengan lembaga itu sebatas yang dibutuhkan untuk kerja sama.",
      "Membatasi informasi yang diberikan kepada mereka agar tidak menjadi bahan kritik yang baru.",
      "Menunggu mereka menghubungi lebih dulu, lalu menanggapi setiap permintaannya dengan baik dan tepat waktu.",
      "Membuka komunikasi lebih dulu, mendengarkan kritik mereka, dan mencari kegiatan yang dapat dikerjakan bersama untuk masyarakat.",
      "Meminta atasan menunjuk orang lain yang lebih berpengalaman menghadapi lembaga yang kritis seperti itu."
    ],
    w: [4, 1, 3, 5, 2],
    exp: "Mengukur kemampuan membangun kemitraan dengan pihak yang kritis. Membuka komunikasi dan mencari kepentingan bersama mengubah pengkritik menjadi mitra; menutup informasi justru memperdalam ketidakpercayaan."
  },
  {
    id: "tkp-jej-006", sub: "TKP", topic: "jejaring",
    q: "Atasan memuji rekan satu tim atas hasil kerja yang sebagian besar Anda kerjakan. Rekan tersebut tidak mengoreksi pujian itu. Sikap Anda adalah …",
    opts: [
      "Menyampaikan kepada atasan di depan forum saat itu juga bahwa pujian tersebut salah alamat karena Andalah yang mengerjakan sebagian besarnya.",
      "Menerimanya, dan pada kesempatan berikutnya melaporkan kemajuan pekerjaan Anda langsung kepada atasan.",
      "Menceritakan kejadian itu kepada rekan-rekan lain agar mereka mengetahui siapa yang sebenarnya mengerjakan.",
      "Membiarkannya berlalu karena yang terpenting pekerjaan tim selesai dengan hasil yang baik dan diakui pimpinan.",
      "Tetap bekerja sama dengan baik, lalu membicarakannya empat mata dengan rekan itu agar peran masing-masing lebih jelas."
    ],
    w: [1, 4, 2, 3, 5],
    exp: "Mengukur kedewasaan menjaga hubungan kerja. Membicarakan langsung dengan rekan secara pribadi menyelesaikan ganjalan tanpa mempermalukan siapa pun; mengoreksi di depan forum merusak hubungan dan suasana tim."
  },
  {
    id: "tkp-jej-007", sub: "TKP", topic: "jejaring",
    q: "Staf dari dinas lain meminta Anda menjelaskan cara mengolah data yang biasa Anda tangani. Permintaan itu bukan bagian dari tugas Anda dan pekerjaan Anda sendiri sedang cukup padat. Yang Anda lakukan …",
    opts: [
      "Mengirimkan panduan tertulis yang Anda miliki dan mempersilakannya bertanya bila ada yang belum jelas.",
      "Menyepakati waktu yang tidak mengganggu tenggat Anda, lalu menjelaskannya sampai ia mampu mengerjakan sendiri.",
      "Menyanggupinya untuk lain waktu, yaitu bila pekerjaan Anda sendiri sudah benar-benar longgar dan tidak ada tenggat.",
      "Menyarankannya mengajukan permintaan resmi melalui atasan Anda agar dapat dijadwalkan dengan baik dan tercatat sebagai kegiatan kedinasan.",
      "Menolaknya dengan sopan karena membantu pegawai dinas lain berada di luar uraian tugas dan kewajiban Anda."
    ],
    w: [4, 5, 2, 3, 1],
    exp: "Mengukur kesediaan berkolaborasi lintas instansi. Mengatur waktu agar tetap dapat membantu sampai tuntas menjaga kewajiban sendiri sekaligus hubungan kerja; menolak dengan alasan uraian tugas menutup peluang kerja sama."
  },
  {
    id: "tkp-jej-008", sub: "TKP", topic: "jejaring",
    q: "Anda ditugaskan mengikuti forum koordinasi tingkat provinsi yang dihadiri banyak instansi. Di sela acara tersedia sesi ramah tamah. Yang Anda lakukan …",
    opts: [
      "Mengikuti sesi itu sambil berbincang santai dengan rekan-rekan dari instansi Anda sendiri yang sudah akrab.",
      "Memanfaatkan waktu tersebut untuk menyelesaikan pekerjaan kantor yang tertunda melalui laptop.",
      "Berkenalan dengan peserta dari instansi yang relevan, bertukar kontak, dan mencatat peluang kerja sama.",
      "Meninggalkan acara lebih awal karena materi inti forum sudah selesai disampaikan dan sesi itu tidak wajib.",
      "Berkenalan dengan beberapa peserta yang kebetulan duduk di dekat Anda, berbincang ringan, dan saling bertukar nomor kontak."
    ],
    w: [3, 2, 5, 1, 4],
    exp: "Mengukur kemampuan memperluas jejaring. Berkenalan secara terarah dan menindaklanjuti peluang menjadikan forum bermanfaat bagi instansi; meninggalkan acara lebih awal menyia-nyiakan kesempatan berjejaring."
  },
  {
    id: "tkp-jej-009", sub: "TKP", topic: "jejaring",
    q: "Dua rekan satu tim berselisih dan saling mendiamkan sehingga pekerjaan tim terhambat. Anda bukan ketua tim. Yang Anda lakukan …",
    opts: [
      "Berbicara dengan keduanya secara terpisah, lalu mendorong mereka bertemu mencari jalan tengah.",
      "Bersikap netral terhadap keduanya dan berfokus pada bagian pekerjaan Anda sendiri karena perselisihan itu urusan pribadi mereka.",
      "Menyampaikan kondisi itu kepada ketua tim agar perselisihan kedua rekan tersebut segera dimediasi olehnya.",
      "Mendukung rekan yang menurut Anda benar agar perselisihan itu cepat selesai dan pekerjaan kembali lancar.",
      "Mengambil alih sebagian pekerjaan mereka untuk sementara waktu agar target tim tetap tercapai tepat waktu."
    ],
    w: [5, 2, 4, 1, 3],
    exp: "Mengukur peran menjaga keharmonisan tim. Menjembatani kedua pihak membantu memulihkan kerja sama; berpihak kepada salah satu memperuncing perselisihan."
  },
  {
    id: "tkp-jej-010", sub: "TKP", topic: "jejaring",
    q: "Sebuah perusahaan yang sedang menjajaki kerja sama dengan instansi Anda mengundang Anda makan malam di restoran mewah untuk “mempererat hubungan”. Sikap Anda adalah …",
    opts: [
      "Menghadirinya sebentar saja sekadar menghormati undangan, tanpa membicarakan urusan pekerjaan sama sekali.",
      "Menolak dengan sopan dan mengusulkan pertemuan resmi di kantor agar terhindar dari konflik kepentingan.",
      "Menolak undangan itu dengan sopan dengan menyampaikan bahwa Anda sudah memiliki keperluan lain.",
      "Menghadirinya karena hubungan baik dengan calon mitra akan memperlancar pekerjaan dan menolak undangan dapat dianggap tidak sopan.",
      "Menanyakan lebih dulu kepada atasan apakah undangan makan malam semacam itu boleh Anda hadiri atau tidak."
    ],
    w: [2, 5, 4, 1, 3],
    exp: "Mengukur kemampuan berjejaring secara berintegritas. Mengalihkan ke pertemuan resmi menjaga hubungan tanpa membuka celah konflik kepentingan; menerima jamuan dari calon mitra dapat memengaruhi objektivitas."
  },
  {
    id: "tkp-jej-011", sub: "TKP", topic: "jejaring",
    q: "Anda mengetahui unit lain di instansi Anda sedang menyiapkan kegiatan yang sangat mirip dengan kegiatan unit Anda, dengan sasaran yang sama. Yang Anda lakukan …",
    opts: [
      "Mempercepat pelaksanaan kegiatan agar unit Anda yang lebih dulu dikenal oleh kelompok sasaran tersebut.",
      "Melaporkan kemiripan kegiatan itu kepada atasan agar ditindaklanjuti melalui koordinasi di tingkat pimpinan.",
      "Melanjutkan kegiatan sesuai rencana semula karena sudah disetujui pimpinan dan anggarannya telah tersedia.",
      "Menghubungi unit tersebut untuk saling memetakan kegiatan, lalu mengusulkan pembagian peran kepada atasan.",
      "Menyesuaikan rancangan kegiatan unit Anda secara diam-diam agar tidak terlihat sama dengan kegiatan unit lain."
    ],
    w: [1, 4, 2, 5, 3],
    exp: "Mengukur orientasi kolaborasi antarunit. Berkoordinasi dan mengusulkan sinergi mencegah pemborosan anggaran; berlomba mendahului unit lain mengutamakan gengsi unit di atas tujuan organisasi."
  },
  {
    id: "tkp-jej-012", sub: "TKP", topic: "jejaring",
    q: "Tim Anda mendapat anggota baru yang pendiam dan belum berbaur, sementara semua orang sedang sibuk mengejar tenggat. Yang Anda lakukan …",
    opts: [
      "Mengajaknya berkenalan, menjelaskan cara kerja tim, dan melibatkannya dalam tugas agar ia cepat menyatu.",
      "Menyapanya dengan ramah dan menawarkan bantuan bila ia memerlukan sesuatu dalam pekerjaannya.",
      "Menyerahkan pengenalan anggota baru sepenuhnya kepada ketua tim yang lebih berwenang mengatur pembagian tugas.",
      "Menunggu ia bertanya lebih dulu karena setiap orang memiliki cara dan waktunya sendiri untuk beradaptasi dengan lingkungan baru.",
      "Tidak melibatkannya dulu sampai tenggat terlewati karena dikhawatirkan justru memperlambat pekerjaan tim."
    ],
    w: [5, 4, 2, 3, 1],
    exp: "Mengukur inisiatif merangkul rekan baru. Mengenalkan cara kerja dan melibatkannya mempercepat kontribusinya bagi tim; menyisihkannya membuat ia makin terasing dan potensi tim terbuang."
  },
  {
    id: "tkp-jej-013", sub: "TKP", topic: "jejaring",
    q: "Anda mengoordinasikan kegiatan gabungan beberapa instansi. Salah satu instansi tidak menanggapi undangan rapat yang sudah dua kali Anda kirim. Yang Anda lakukan …",
    opts: [
      "Melaporkan ketidakhadiran instansi itu kepada atasan Anda dan menunggu arahan mengenai langkah selanjutnya.",
      "Mencoret instansi itu dari daftar peserta kegiatan karena dinilai tidak berminat dan menghambat persiapan.",
      "Mengirim undangan ketiga yang disertai tembusan kepada pimpinan instansi tersebut agar mendapat perhatian dan segera ditanggapi.",
      "Melanjutkan rapat tanpa kehadiran instansi itu, lalu mengirimkan notula hasil rapat kepada mereka sebagai informasi.",
      "Menghubungi narahubungnya melalui telepon, menanyakan kendalanya, dan menawarkan pilihan waktu atau pertemuan daring."
    ],
    w: [3, 1, 4, 2, 5],
    exp: "Mengukur kegigihan dalam berkoordinasi. Menghubungi langsung dan menawarkan alternatif menunjukkan upaya aktif menjaga keterlibatan mitra; mencoret instansi memutus kerja sama yang dibutuhkan kegiatan."
  },
  {
    id: "tkp-jej-014", sub: "TKP", topic: "jejaring",
    q: "Anda keliru mengirim jadwal kegiatan di grup percakapan antarinstansi, lalu seorang peserta dari instansi lain menegur Anda di grup tersebut. Sikap Anda adalah …",
    opts: [
      "Membalas di grup bahwa teguran seperti itu sebaiknya disampaikan secara pribadi, bukan di depan banyak orang.",
      "Menjelaskan melalui pesan pribadi kepada penegur bahwa Anda menerima data itu dari pihak lain.",
      "Mengakui kekeliruan itu di grup, segera mengirim ralat yang jelas, dan berterima kasih atas koreksinya.",
      "Mengirim ralat jadwal yang benar di grup tanpa membahas teguran yang disampaikan peserta tersebut.",
      "Menghapus pesan yang keliru itu dari grup dan menunggu sampai ada peserta yang menanyakan jadwal kegiatan yang benar."
    ],
    w: [1, 3, 5, 4, 2],
    exp: "Mengukur keterbukaan menerima koreksi dari mitra kerja. Mengakui, meralat, dan berterima kasih menjaga kepercayaan serta kejelasan informasi; mempersoalkan cara menegur mengalihkan perhatian dari kesalahan yang perlu diperbaiki."
  },
  {
    id: "tkp-jej-015", sub: "TKP", topic: "jejaring",
    q: "Atasan menunjuk Anda mewakili unit dalam tim kerja lintas bidang yang anggotanya jauh lebih senior daripada Anda. Yang Anda lakukan …",
    opts: [
      "Mempelajari bahan lebih dulu, menyampaikan pandangan unit dengan santun, dan aktif berkomunikasi dengan anggota senior.",
      "Meminta atasan menunjuk orang lain yang lebih senior karena Anda merasa belum pantas dan khawatir pandangan unit tidak didengar.",
      "Hadir dan melaporkan hasil rapat kepada atasan tanpa banyak berpendapat di hadapan para senior.",
      "Meminta rekan yang lebih senior di unit Anda untuk ikut menemani dalam setiap rapat tim kerja tersebut.",
      "Hadir dalam setiap rapat, mencatat dengan cermat, dan menyampaikan pandangan unit hanya bila diminta oleh pimpinan rapat."
    ],
    w: [5, 1, 3, 2, 4],
    exp: "Mengukur kepercayaan diri membangun hubungan dengan pihak yang lebih senior. Persiapan matang dan komunikasi aktif membuat kepentingan unit terwakili; menolak penunjukan menyia-nyiakan kepercayaan atasan."
  },
  {
    id: "tkp-jej-016", sub: "TKP", topic: "jejaring",
    q: "Tim Anda bekerja dari lokasi yang berbeda-beda. Beberapa kali terjadi salah paham mengenai pembagian tugas karena komunikasi hanya melalui pesan singkat. Yang Anda lakukan …",
    opts: [
      "Menanyakan langsung kepada ketua tim setiap kali ada pembagian tugas yang menurut Anda belum cukup jelas.",
      "Mengerjakan bagian Anda menurut pemahaman sendiri lebih dulu dan memperbaikinya bila ternyata keliru.",
      "Mengusulkan rapat daring singkat secara berkala dan papan tugas bersama agar setiap kesepakatan tercatat.",
      "Menunggu sampai tim kembali bekerja bersama di kantor untuk meluruskan semua salah paham yang terjadi.",
      "Menuliskan pesan Anda lebih rinci dan meminta konfirmasi rekan setiap selesai berbagi tugas."
    ],
    w: [3, 2, 5, 1, 4],
    exp: "Mengukur inisiatif memperbaiki koordinasi tim. Mengusulkan mekanisme komunikasi yang jelas mencegah salah paham berulang bagi seluruh tim; menunggu sampai bertemu langsung membiarkan pekerjaan terus terganggu."
  },

  /* ── SOSIAL BUDAYA ── */
  {
    id: "tkp-sos-001", sub: "TKP", topic: "sosbud",
    q: "Anda baru ditempatkan di daerah yang adatnya berbeda dengan daerah asal Anda. Tokoh masyarakat mengundang Anda menghadiri upacara adat setempat. Sikap Anda adalah …",
    opts: [
      "Hadir sebentar pada awal acara untuk menghormati undangan, lalu berpamitan kepada tuan rumah dengan alasan masih ada pekerjaan kantor.",
      "Tidak hadir karena upacara adat itu tidak berkaitan langsung dengan tugas kedinasan yang Anda emban.",
      "Menghadirinya sampai selesai dan mengikuti apa pun yang dilakukan oleh para tamu lain tanpa banyak bertanya.",
      "Menitipkan ucapan selamat melalui rekan kerja karena Anda belum memahami adat dan khawatir salah bersikap.",
      "Menghadirinya, menanyakan tata cara yang patut kepada tokoh setempat, dan mengikutinya sejauh sesuai keyakinan Anda."
    ],
    w: [3, 1, 4, 2, 5],
    exp: "Mengukur kemampuan beradaptasi dengan budaya setempat. Hadir sambil belajar tata caranya menunjukkan penghargaan yang tulus; tidak hadir dengan alasan bukan urusan dinas menutup kesempatan diterima masyarakat."
  },
  {
    id: "tkp-sos-002", sub: "TKP", topic: "sosbud",
    q: "Rekan kerja yang berbeda agama meminta bertukar jadwal piket dengan Anda karena ia akan merayakan hari besar keagamaannya. Anda tidak memiliki acara pada hari itu. Sikap Anda adalah …",
    opts: [
      "Menyarankannya mencari rekan lain yang jadwal piketnya lebih longgar daripada jadwal Anda pada pekan itu.",
      "Menyanggupinya dengan senang hati dan memastikan pergantian jadwal itu dilaporkan kepada atasan.",
      "Menyanggupinya dengan syarat ia bersedia menggantikan jadwal piket Anda pada kesempatan lain yang Anda tentukan.",
      "Menolaknya karena jadwal piket sudah ditetapkan atasan dan berlaku sama bagi semua pegawai tanpa kecuali.",
      "Menyarankannya mengajukan permohonan kepada atasan agar pergantian jadwal diatur secara resmi oleh kantor."
    ],
    w: [2, 5, 4, 1, 3],
    exp: "Mengukur toleransi dalam lingkungan kerja majemuk. Membantu dengan tulus dan tetap tertib administrasi menghormati hak rekan beribadah; menolak padahal mampu membantu menunjukkan kurangnya kepedulian terhadap keberagaman."
  },
  {
    id: "tkp-sos-003", sub: "TKP", topic: "sosbud",
    q: "Saat istirahat, seorang rekan menirukan logat daerah rekan lain sebagai bahan candaan. Rekan yang ditirukan tampak tidak nyaman, sedangkan yang lain tertawa. Yang Anda lakukan …",
    opts: [
      "Ikut tertawa bersama yang lain agar suasana istirahat tetap cair dan Anda tidak dianggap terlalu kaku.",
      "Menegurnya saat itu juga di hadapan rekan-rekan agar candaan tersebut segera berhenti dan tidak terulang.",
      "Diam saja karena hal itu sudah menjadi candaan biasa di antara mereka dan rekan yang ditirukan tidak menyampaikan keberatan.",
      "Mengalihkan pembicaraan, lalu mengingatkan rekan yang bercanda itu secara pribadi setelahnya.",
      "Menghibur rekan yang ditirukan setelah kejadian itu agar ia tidak berkecil hati dengan logat daerahnya."
    ],
    w: [1, 4, 2, 5, 3],
    exp: "Mengukur kepekaan terhadap perbedaan latar budaya. Menghentikan candaan tanpa mempermalukan lalu menegur secara pribadi melindungi rekan dan menjaga hubungan; ikut tertawa membenarkan perilaku yang merendahkan."
  },
  {
    id: "tkp-sos-004", sub: "TKP", topic: "sosbud",
    q: "Seorang warga meminta agar ia hanya dilayani oleh petugas yang berasal dari suku yang sama dengannya. Saat itu Anda yang bertugas di loket. Sikap Anda adalah …",
    opts: [
      "Menanyakan lebih dulu kepada atasan apakah permintaan seperti itu boleh dipenuhi oleh petugas loket.",
      "Memanggilkan petugas yang ia minta agar urusannya cepat selesai dan ia pulang dengan perasaan puas.",
      "Menjelaskan dengan ramah bahwa semua petugas melayani dengan standar yang sama, lalu melayaninya sebaik mungkin.",
      "Menolak melayaninya sampai ia bersedia dilayani oleh petugas mana pun yang bertugas, agar ia belajar menghargai semua petugas.",
      "Melayaninya seperti pemohon lain dengan sebaik-baiknya tanpa menanggapi permintaannya mengenai asal petugas."
    ],
    w: [3, 2, 5, 1, 4],
    exp: "Mengukur sikap nondiskriminatif. Penjelasan ramah yang diikuti layanan bermutu menghapus prasangka tanpa konflik; menolak melayani membalas prasangka dengan sikap yang sama kerasnya."
  },
  {
    id: "tkp-sos-005", sub: "TKP", topic: "sosbud",
    q: "Anda menjadi panitia makan siang bersama tim. Anggota tim memiliki latar agama dan kebiasaan makan yang beragam. Yang Anda lakukan …",
    opts: [
      "Menanyakan pantangan setiap anggota lebih dulu, lalu memilih tempat yang menyediakan pilihan bagi semua.",
      "Memilih tempat langganan tim seperti biasa dan mempersilakan anggota yang berpantang membawa bekal sendiri.",
      "Memilih tempat dengan menu yang beragam sehingga setiap orang dapat menyesuaikan sendiri.",
      "Memilih tempat kesukaan Anda sendiri karena panitialah yang berwenang menentukan tempat makan bersama.",
      "Memilih tempat berdasarkan suara terbanyak anggota tim agar keputusannya dianggap adil dan tidak ada yang merasa dipaksa."
    ],
    w: [5, 2, 4, 1, 3],
    exp: "Mengukur kepekaan terhadap keberagaman dalam hal sehari-hari. Menanyakan kebutuhan setiap orang memastikan tidak ada yang tersisih; memilih menurut selera sendiri mengabaikan rekan yang memiliki pantangan."
  },
  {
    id: "tkp-sos-006", sub: "TKP", topic: "sosbud",
    q: "Program sosialisasi yang Anda bawa ditolak sebagian warga karena dianggap tidak sejalan dengan tradisi setempat. Yang Anda lakukan …",
    opts: [
      "Menunda program di wilayah itu dan mendahulukan wilayah lain yang warganya lebih mudah menerima program.",
      "Melaporkan penolakan itu kepada pimpinan dan menunggu arahan mengenai langkah selanjutnya di wilayah tersebut.",
      "Tetap menjalankan program sesuai jadwal karena sudah menjadi ketentuan pemerintah yang wajib dilaksanakan.",
      "Menemui tokoh adat untuk mendengar keberatan mereka, lalu menyesuaikan cara penyampaian program dengan nilai setempat.",
      "Meminta bantuan tokoh adat untuk menjelaskan manfaat program tersebut kepada warga yang menolak."
    ],
    w: [2, 3, 1, 5, 4],
    exp: "Mengukur kemampuan menyelaraskan program dengan kearifan lokal. Mendengar keberatan dan menyesuaikan pendekatan membuat program diterima; memaksakan pelaksanaan memicu penolakan yang lebih luas."
  },
  {
    id: "tkp-sos-007", sub: "TKP", topic: "sosbud",
    q: "Tim Anda mendapat rekan baru penyandang disabilitas rungu. Selama ini rapat tim berlangsung secara lisan dan cepat. Yang Anda lakukan …",
    opts: [
      "Duduk di sebelahnya pada setiap rapat dan menuliskan inti pembicaraan untuknya agar ia tidak tertinggal informasi penting.",
      "Mengusulkan agar rapat dilengkapi tayangan atau catatan tertulis sehingga ia dapat mengikuti dan berpendapat.",
      "Menyerahkan pengaturan kebutuhannya kepada atasan atau bagian kepegawaian yang lebih berwenang menanganinya.",
      "Mengirimkan notula lengkap kepadanya setiap kali rapat tim selesai agar ia tetap mengetahui hasilnya.",
      "Mengusulkan agar ia tidak perlu mengikuti rapat dan cukup menerima hasilnya saja supaya rapat tetap cepat."
    ],
    w: [4, 5, 2, 3, 1],
    exp: "Mengukur sikap inklusif. Mengubah cara rapat agar dapat diikuti semua orang memberi kesempatan setara; mengusulkan ia tidak ikut rapat sama saja dengan menyisihkannya dari pengambilan keputusan."
  },
  {
    id: "tkp-sos-008", sub: "TKP", topic: "sosbud",
    q: "Rumah ibadah di sebelah kantor Anda menggelar perayaan keagamaan sehingga jalan depan kantor ramai dan lahan parkir pengunjung berkurang. Yang Anda lakukan …",
    opts: [
      "Menyesuaikan diri dengan memarkir kendaraan di tempat lain yang agak jauh selama perayaan keagamaan itu berlangsung.",
      "Mengeluhkan keramaian tersebut kepada rekan-rekan kerja karena mengganggu kenyamanan bekerja dan menyulitkan pengunjung kantor.",
      "Menginformasikan keadaan itu kepada atasan agar diketahui dan ditindaklanjuti apabila memang diperlukan.",
      "Meminta panitia memindahkan kegiatannya ke tempat lain karena dinilai mengganggu jam layanan kantor.",
      "Berkoordinasi dengan panitia mengenai pengaturan parkir dan memberi tahu pengunjung kantor jalur alternatifnya."
    ],
    w: [4, 2, 3, 1, 5],
    exp: "Mengukur toleransi yang disertai tanggung jawab layanan. Berkoordinasi menghormati kegiatan ibadah sekaligus menjaga akses pengunjung; meminta kegiatan dipindahkan tidak menghargai hak warga menjalankan ibadahnya."
  },
  {
    id: "tkp-sos-009", sub: "TKP", topic: "sosbud",
    q: "Anda diminta mengusulkan satu rekan untuk mengikuti pelatihan bergengsi. Seorang kandidat berasal dari daerah yang sama dan akrab dengan Anda, sedangkan kandidat lain lebih memenuhi kriteria. Yang Anda lakukan …",
    opts: [
      "Mengusulkan kedua kandidat sekaligus dan menyerahkan keputusan akhirnya kepada pimpinan agar lebih objektif.",
      "Mengusulkan rekan sedaerah karena Anda lebih mengenal watak dan kemampuannya sehingga lebih yakin ia tidak akan mengecewakan.",
      "Mengusulkan kandidat yang paling memenuhi kriteria tanpa merasa perlu menjelaskan alasannya.",
      "Meminta rekan lain yang mengusulkan agar Anda tidak dianggap pilih kasih oleh siapa pun di lingkungan kantor.",
      "Mengusulkan kandidat yang paling memenuhi kriteria dan menjelaskan dasar penilaiannya secara terbuka."
    ],
    w: [3, 1, 4, 2, 5],
    exp: "Mengukur objektivitas di tengah ikatan kedaerahan. Memilih berdasarkan kriteria secara terbuka menjaga keadilan dan kepercayaan tim; mendahulukan rekan sedaerah adalah bentuk primordialisme."
  },
  {
    id: "tkp-sos-010", sub: "TKP", topic: "sosbud",
    q: "Orang tua seorang rekan kerja yang berbeda agama meninggal dunia. Rombongan kantor akan melayat, sedangkan Anda belum memahami tata cara di rumah duka agama tersebut. Sikap Anda adalah …",
    opts: [
      "Mengirim ucapan dukacita kepada rekan tersebut melalui pesan singkat karena itu sudah cukup mewakili.",
      "Ikut melayat setelah bertanya kepada rekan yang paham tentang tata cara yang pantas di rumah duka.",
      "Ikut melayat bersama rombongan kantor dan mengikuti saja apa yang dilakukan oleh rekan-rekan lain.",
      "Tidak ikut melayat karena khawatir salah bersikap dalam tata cara agama yang tidak Anda pahami.",
      "Menitipkan sumbangan dukacita dan salam belasungkawa melalui rekan yang berangkat melayat ke rumah duka bersama rombongan."
    ],
    w: [2, 5, 4, 1, 3],
    exp: "Mengukur empati lintas keyakinan. Hadir setelah mencari tahu tata cara yang pantas menunjukkan kepedulian sekaligus penghormatan; tidak datang karena takut salah mengorbankan empati kepada rekan yang berduka."
  },
  {
    id: "tkp-sos-011", sub: "TKP", topic: "sosbud",
    q: "Seorang warga berpenampilan sederhana mengadu kepada Anda bahwa ia baru saja dilayani dengan ketus oleh rekan Anda, sedangkan pemohon yang berpakaian rapi dilayani dengan ramah. Yang Anda lakukan …",
    opts: [
      "Melayaninya dengan ramah dan sebaik mungkin sampai seluruh urusannya selesai agar kesan buruk yang ia alami dapat terobati.",
      "Mengatakan bahwa Anda tidak tahu-menahu karena bukan Anda yang melayaninya beberapa saat yang lalu.",
      "Meminta maaf atas pengalamannya, melayaninya sampai tuntas, dan melaporkan kejadian itu kepada atasan.",
      "Menjelaskan bahwa rekan Anda mungkin sedang lelah dan sama sekali tidak bermaksud membeda-bedakan warga.",
      "Menyarankannya menulis pengaduan resmi melalui kotak saran yang tersedia di ruang tunggu kantor."
    ],
    w: [4, 1, 5, 2, 3],
    exp: "Mengukur kepedulian terhadap perlakuan yang setara. Memulihkan layanan dan mendorong pembinaan mencegah diskriminasi terulang; berlepas tangan membiarkan warga merasa direndahkan."
  },
  {
    id: "tkp-sos-012", sub: "TKP", topic: "sosbud",
    q: "Anda ditugaskan di wilayah pesisir terpencil. Sebagian besar warga melaut sejak dini hari dan baru kembali sore, sehingga jarang dapat datang pada jam layanan kantor. Yang Anda lakukan …",
    opts: [
      "Mempelajari ritme kegiatan warga dan mengusulkan kepada pimpinan penyesuaian jadwal layanan agar mudah mereka jangkau.",
      "Menyesuaikan diri secara bertahap dengan kebiasaan warga sambil tetap menjalankan jadwal layanan yang ada.",
      "Mengimbau warga agar meluangkan waktu pada jam kerja kantor bila memerlukan layanan, walaupun harus libur melaut sehari.",
      "Menjalankan jadwal layanan sesuai ketentuan dan menyosialisasikannya kepada warga secara berkala.",
      "Mengajukan pindah tugas karena kondisi daerah itu tidak sesuai dengan harapan Anda saat mendaftar."
    ],
    w: [5, 4, 2, 3, 1],
    exp: "Mengukur kemampuan menyesuaikan diri dengan kondisi sosial setempat. Menyelaraskan layanan dengan ritme hidup warga membuat layanan benar-benar terjangkau; meminta pindah berarti menghindari tantangan penugasan."
  },
  {
    id: "tkp-sos-013", sub: "TKP", topic: "sosbud",
    q: "Panitia kegiatan kantor selama ini hanya mengadakan perayaan hari besar agama yang dianut sebagian besar pegawai. Beberapa rekan beragama lain tidak pernah difasilitasi. Sikap Anda adalah …",
    opts: [
      "Menyampaikan kepada panitia bahwa rekan-rekan beragama lain juga perlu diperhatikan pada tahun mendatang.",
      "Menganggapnya wajar karena acara kantor memang mengikuti agama dengan jumlah pemeluk yang terbanyak.",
      "Mengucapkan selamat secara pribadi kepada rekan yang sedang merayakan hari besar keagamaannya.",
      "Mengusulkan kepada panitia agar hari besar semua agama pegawai mendapat ruang setara dan menawarkan diri membantu.",
      "Mengikuti saja rencana panitia karena kebiasaan itu sudah berjalan bertahun-tahun tanpa ada yang keberatan."
    ],
    w: [4, 1, 3, 5, 2],
    exp: "Mengukur komitmen terhadap kesetaraan dalam keberagaman. Mengusulkan perlakuan setara dan ikut membantu mewujudkannya memperkuat rasa memiliki semua pegawai; menganggapnya wajar melanggengkan pengabaian terhadap kelompok kecil."
  },
  {
    id: "tkp-sos-014", sub: "TKP", topic: "sosbud",
    q: "Dalam kunjungan lapangan, warga menyuguhkan makanan tradisional yang asing bagi Anda. Anda tidak memiliki pantangan terhadap bahan makanannya. Sikap Anda adalah …",
    opts: [
      "Menolaknya dengan halus dan meminta air putih saja kepada tuan rumah agar tidak merepotkan mereka.",
      "Menerimanya dengan baik dan membawanya pulang dengan alasan Anda masih kenyang setelah makan siang.",
      "Membiarkannya di meja tanpa menyentuhnya sampai kunjungan selesai karena Anda tidak terbiasa dengan makanan yang belum dikenal.",
      "Menerimanya dengan gembira, mencicipinya, dan bertanya tentang makanan itu sebagai bentuk penghargaan.",
      "Mencicipinya sedikit untuk menghormati tuan rumah yang sudah bersusah payah menyiapkan suguhan itu bagi rombongan."
    ],
    w: [2, 3, 1, 5, 4],
    exp: "Mengukur penghargaan terhadap budaya setempat. Mencicipi dan menunjukkan minat mempererat hubungan dengan warga; membiarkan suguhan tanpa disentuh dapat dianggap merendahkan tuan rumah."
  },
  {
    id: "tkp-sos-015", sub: "TKP", topic: "sosbud",
    q: "Warga di lingkungan rumah dinas Anda yang baru mengadakan kerja bakti pada hari libur. Anda merasa lelah setelah sepekan bekerja. Sikap Anda adalah …",
    opts: [
      "Menyampaikan permohonan maaf kepada ketua RT karena Anda tidak dapat hadir pada kerja bakti tersebut.",
      "Menyumbang makanan dan minuman untuk warga yang bekerja bakti sebagai pengganti kehadiran Anda pada kegiatan itu.",
      "Tidak ikut karena hari libur adalah waktu pribadi untuk memulihkan tenaga setelah sepekan bekerja.",
      "Ikut serta beberapa saat pada awal kegiatan, lalu berpamitan kepada warga untuk beristirahat di rumah.",
      "Ikut serta sejak awal dan memanfaatkannya untuk mengenal warga di sekitar tempat tinggal Anda."
    ],
    w: [2, 3, 1, 4, 5],
    exp: "Mengukur kesediaan berbaur dengan masyarakat. Ikut bekerja bakti membangun kedekatan dengan lingkungan baru; mengabaikannya tanpa kabar membuat Anda berjarak dari warga."
  },
  {
    id: "tkp-sos-016", sub: "TKP", topic: "sosbud",
    q: "Tim Anda terdiri atas pegawai senior dan pegawai muda. Rekan senior kerap menganggap usul pegawai muda kurang sopan karena disampaikan terlalu lugas, dan Anda termasuk pegawai muda. Sikap Anda adalah …",
    opts: [
      "Tetap menyampaikan usul dengan gaya Anda sendiri karena yang terpenting isinya benar dan bermanfaat.",
      "Menyampaikan usul secara langsung dengan bahasa yang lebih santun tanpa mengurangi isinya.",
      "Menyampaikan usul hanya bila diminta agar tidak menimbulkan gesekan dengan rekan-rekan senior di tim.",
      "Menyimpan usul Anda untuk diri sendiri karena rekan senior jauh lebih berpengalaman dalam pekerjaan itu.",
      "Menyampaikan usul melalui ketua tim saja agar tidak menyinggung perasaan rekan-rekan yang lebih senior."
    ],
    w: [1, 5, 3, 2, 4],
    exp: "Mengukur kemampuan menjembatani perbedaan nilai antargenerasi. Menyesuaikan cara tanpa mengorbankan isi membuat gagasan diterima dan hubungan terjaga; bersikukuh pada gaya sendiri mengabaikan norma kesantunan yang dijunjung rekan kerja."
  },

  /* ── TEKNOLOGI INFORMASI DAN KOMUNIKASI ── */
  {
    id: "tkp-tik-001", sub: "TKP", topic: "tik",
    q: "Kantor Anda mulai mewajibkan aplikasi persuratan elektronik yang belum pernah Anda gunakan. Pelatihan resmi baru dijadwalkan bulan depan. Yang Anda lakukan …",
    opts: [
      "Tetap memakai cara lama untuk sementara sampai ada teguran dari atasan untuk beralih ke aplikasi baru.",
      "Meminta rekan yang sudah paham mengajari Anda pada waktu luangnya, lalu mulai menggunakan aplikasi itu untuk pekerjaan sehari-hari.",
      "Mempelajari panduannya, langsung mencoba, dan bertanya kepada admin bila menemui kendala agar dapat segera memakainya.",
      "Meminta rekan mengerjakan bagian Anda di aplikasi itu untuk sementara sampai Anda sempat mempelajarinya.",
      "Menunggu pelatihan resmi bulan depan agar tidak salah langkah saat mulai menggunakan aplikasi tersebut."
    ],
    w: [2, 4, 5, 1, 3],
    exp: "Mengukur kemauan belajar teknologi baru. Belajar mandiri dan langsung mencoba membuat Anda cepat produktif; menitipkan pekerjaan kepada rekan menghindari kewajiban menguasai alat kerja sendiri."
  },
  {
    id: "tkp-tik-002", sub: "TKP", topic: "tik",
    q: "Akun rekan Anda pada aplikasi kepegawaian terkunci, padahal ia dikejar tenggat. Ia meminta kata sandi akun Anda untuk sementara. Sikap Anda adalah …",
    opts: [
      "Tidak memberikan kata sandi, tetapi membantunya menghubungi admin agar akunnya segera dibuka kembali.",
      "Mengerjakan sendiri bagian yang ia perlukan melalui akun Anda agar tenggat pekerjaannya tetap terkejar.",
      "Memberikan kata sandi karena ia rekan dekat yang sudah lama Anda percaya dan tenggatnya sangat mendesak.",
      "Menolak memberikan kata sandi dan menyarankan ia segera menghubungi admin sistem untuk membuka akunnya.",
      "Meminjamkan kata sandi sekali ini karena keadaannya mendesak, lalu segera menggantinya setelah ia selesai memakainya."
    ],
    w: [5, 3, 1, 4, 2],
    exp: "Mengukur kesadaran keamanan informasi. Menjaga kerahasiaan kata sandi sambil tetap membantu mencari jalan resmi melindungi data dan hubungan kerja; menyerahkan kata sandi membuat setiap tindakan di akun itu menjadi tanggung jawab Anda."
  },
  {
    id: "tkp-tik-003", sub: "TKP", topic: "tik",
    q: "Di grup percakapan keluarga beredar kabar bohong tentang kebijakan instansi tempat Anda bekerja. Anda mengetahui informasi yang benar. Yang Anda lakukan …",
    opts: [
      "Menyampaikan di grup bahwa kabar itu tidak benar tanpa merasa perlu menyertakan rujukan atau penjelasannya.",
      "Meluruskannya dengan menyertakan tautan sumber resmi agar anggota grup dapat memeriksanya sendiri.",
      "Mengabaikannya karena kabar semacam itu biasanya akan hilang dengan sendirinya setelah beberapa hari.",
      "Menghubungi pengirimnya secara pribadi dan memintanya menghapus pesan tersebut dari grup keluarga.",
      "Meneruskannya ke beberapa grup lain untuk menanyakan apakah ada yang mengetahui bahwa kabar tersebut memang benar atau tidak."
    ],
    w: [4, 5, 2, 3, 1],
    exp: "Mengukur literasi digital. Klarifikasi yang disertai sumber resmi menghentikan hoaks dan mendidik anggota grup; meneruskan pesan justru ikut menyebarkan kabar bohong."
  },
  {
    id: "tkp-tik-004", sub: "TKP", topic: "tik",
    q: "Sistem layanan daring kantor Anda tiba-tiba tidak dapat diakses pada jam sibuk dan antrean pemohon mulai menumpuk. Yang Anda lakukan …",
    opts: [
      "Meminta pemohon menunggu di tempat sambil sesekali Anda mencoba memuat ulang sistem, dengan harapan gangguan segera berakhir.",
      "Menyarankan para pemohon pulang dan datang kembali esok hari ketika sistem sudah berjalan normal.",
      "Melapor kepada tim TI dan mencatat data pemohon secara manual untuk diinput setelah sistem pulih.",
      "Memberi tahu pemohon tentang gangguan, melapor kepada tim TI, dan menjalankan prosedur manual sementara sesuai ketentuan.",
      "Menutup loket untuk sementara tanpa penjelasan sampai sistem dapat diakses kembali oleh petugas."
    ],
    w: [3, 2, 4, 5, 1],
    exp: "Mengukur ketangguhan layanan saat teknologi terganggu. Menginformasikan, melapor, dan menjalankan prosedur cadangan menjaga layanan tetap berjalan; menutup loket tanpa penjelasan membuat pemohon tidak mendapat kepastian."
  },
  {
    id: "tkp-tik-005", sub: "TKP", topic: "tik",
    q: "Anda menerima surel yang mengatasnamakan bagian TI, meminta Anda mengeklik tautan dan memasukkan kata sandi untuk “pembaruan akun”. Alamat pengirimnya tampak tidak biasa. Yang Anda lakukan …",
    opts: [
      "Tidak mengeklik tautan, memastikan kebenarannya kepada bagian TI lewat kanal resmi, dan mengingatkan rekan lain.",
      "Menanyakan kepada rekan di meja sebelah apakah ia menerima surel yang sama dan apa yang ia lakukan.",
      "Tidak mengeklik tautan itu, lalu melaporkan surel tersebut kepada bagian TI agar dapat diperiksa lebih lanjut.",
      "Mengikuti petunjuknya karena pengirim surel itu memakai nama bagian TI dan pembaruan akun memang hal biasa.",
      "Menghapus surel itu dari kotak masuk dan melanjutkan pekerjaan seperti biasa tanpa memberi tahu siapa pun."
    ],
    w: [5, 2, 4, 1, 3],
    exp: "Mengukur kewaspadaan terhadap pengelabuan (phishing). Memverifikasi melalui kanal resmi dan mengingatkan rekan melindungi seluruh kantor; memasukkan kata sandi pada tautan mencurigakan membuka akses bagi pihak tidak berwenang."
  },
  {
    id: "tkp-tik-006", sub: "TKP", topic: "tik",
    q: "Rekan senior yang hampir pensiun kesulitan mengisi aplikasi laporan kinerja dan setiap bulan meminta Anda mengisikannya. Yang Anda lakukan …",
    opts: [
      "Mengatakan bahwa setiap pegawai harus mampu mengisi laporan kinerjanya sendiri tanpa bergantung pada orang lain.",
      "Mengajarinya langkah-langkah pengisian setiap kali ia datang bertanya kepada Anda, dengan sabar dan tanpa menunjukkan rasa keberatan.",
      "Menyarankannya mengikuti pelatihan resmi yang diadakan oleh bagian kepegawaian agar diajari oleh ahlinya.",
      "Mengisikannya seperti biasa agar cepat selesai dan pekerjaan Anda sendiri tidak ikut tertunda karenanya.",
      "Meluangkan waktu mendampinginya berlatih langkah demi langkah dan membuatkan catatan ringkas agar ia mandiri."
    ],
    w: [1, 4, 2, 3, 5],
    exp: "Mengukur kesediaan membantu rekan beradaptasi dengan teknologi. Mendampingi sampai mandiri menyelesaikan masalah untuk seterusnya; menolak begitu saja meninggalkan rekan dalam kesulitan."
  },
  {
    id: "tkp-tik-007", sub: "TKP", topic: "tik",
    q: "Anda hendak mengunggah foto kegiatan kantor ke akun media sosial pribadi. Pada salah satu foto, di latar belakang terlihat layar komputer yang menampilkan data warga. Yang Anda lakukan …",
    opts: [
      "Memburamkan bagian layar yang menampilkan data warga sebelum mengunggah foto tersebut ke akun Anda.",
      "Mengunggahnya karena tulisan pada layar di latar belakang terlalu kecil untuk dapat dibaca orang.",
      "Memeriksa semua foto, tidak mengunggah yang memuat data warga, dan memilih foto lain yang aman.",
      "Mengunggahnya lebih dulu karena kegiatannya menarik, lalu menghapusnya bila ada pihak yang menyatakan keberatan.",
      "Mengunggah foto itu dengan pengaturan hanya dapat dilihat oleh daftar teman dekat Anda saja."
    ],
    w: [4, 1, 5, 2, 3],
    exp: "Mengukur etika bermedia sosial dan perlindungan data pribadi. Memilih foto yang bebas data warga menghilangkan risiko sepenuhnya; mengunggah dengan anggapan tulisan tidak terbaca tetap berpotensi membocorkan data."
  },
  {
    id: "tkp-tik-008", sub: "TKP", topic: "tik",
    q: "Rekapitulasi data bulanan di unit Anda masih disalin satu per satu secara manual dan menghabiskan dua hari kerja. Anda mengetahui ada fitur lembar kerja yang dapat mengotomatiskannya. Yang Anda lakukan …",
    opts: [
      "Mencoba fitur itu sampai berhasil, lalu mengusulkannya kepada atasan dan membagikan caranya kepada rekan satu tim.",
      "Memakainya untuk pekerjaan Anda sendiri agar rekapitulasi yang Anda pegang lebih cepat selesai dan lebih jarang salah salin.",
      "Tetap memakai cara manual karena sudah menjadi kebiasaan unit selama bertahun-tahun dan hasilnya terbukti.",
      "Menyampaikan gagasan itu kepada atasan dan menunggu keputusan apakah cara tersebut boleh diterapkan.",
      "Menunggu instansi menyediakan aplikasi khusus yang dirancang untuk pekerjaan itu agar hasilnya seragam dan resmi dipakai semua unit."
    ],
    w: [5, 4, 2, 3, 1],
    exp: "Mengukur pemanfaatan teknologi untuk meningkatkan kinerja. Membuktikan manfaatnya lalu menularkannya meningkatkan efisiensi seluruh unit; menunggu aplikasi khusus menunda perbaikan yang sebenarnya sudah dapat dilakukan."
  },
  {
    id: "tkp-tik-009", sub: "TKP", topic: "tik",
    q: "Besok Anda harus memaparkan laporan dalam rapat daring, padahal koneksi internet di lokasi tugas Anda sering terputus. Yang Anda lakukan …",
    opts: [
      "Meminta kepada penyelenggara agar jadwal paparan Anda diundur ke rapat berikutnya dengan alasan koneksi.",
      "Menyiapkan paparan dengan suara saja tanpa menyalakan kamera agar beban koneksi menjadi lebih ringan.",
      "Mengirim bahan paparan kepada moderator lebih dulu, menyiapkan koneksi cadangan, dan menguji perangkat sebelum rapat.",
      "Mengikuti rapat seadanya karena gangguan koneksi di lokasi tugas sepenuhnya berada di luar kendali Anda.",
      "Meminta rekan di kantor bersiap membacakan bahan Anda apabila koneksi di lokasi tugas terputus di tengah-tengah paparan."
    ],
    w: [2, 4, 5, 1, 3],
    exp: "Mengukur kesiapan menggunakan teknologi secara andal. Menyiapkan cadangan dan menguji perangkat mengantisipasi gangguan sebelum terjadi; pasrah pada keadaan berisiko menggagalkan paparan."
  },
  {
    id: "tkp-tik-010", sub: "TKP", topic: "tik",
    q: "Anda menemukan sebuah flashdisk tanpa label tertinggal di ruang rapat kantor. Yang Anda lakukan …",
    opts: [
      "Mencolokkannya ke komputer kerja Anda untuk mencari tahu nama pemiliknya dari berkas yang tersimpan.",
      "Mengumumkan temuan itu di grup kantor dan menyimpannya di laci meja Anda sampai pemiliknya datang mengambil.",
      "Mencolokkannya ke komputer cadangan yang jarang dipakai untuk melihat isinya dan mengenali pemiliknya.",
      "Membiarkannya di tempat semula agar pemiliknya mudah menemukannya ketika kembali ke ruang rapat.",
      "Menyerahkannya kepada bagian TI atau tata usaha tanpa mencolokkannya ke komputer mana pun."
    ],
    w: [1, 4, 2, 3, 5],
    exp: "Mengukur kesadaran keamanan perangkat. Menyerahkan kepada pihak berwenang tanpa mencolokkannya mencegah risiko perangkat lunak berbahaya dan menjaga privasi pemiliknya; mencolokkan ke komputer kerja dapat membahayakan jaringan kantor."
  },
  {
    id: "tkp-tik-011", sub: "TKP", topic: "tik",
    q: "Seorang warga mengirim pesan ke akun media sosial pribadi Anda, menanyakan status berkasnya dan meminta dokumennya dikirim melalui pesan tersebut. Yang Anda lakukan …",
    opts: [
      "Menjawab status berkasnya secara umum dan memintanya menghubungi kanal resmi untuk memperoleh dokumen yang dimaksud.",
      "Mengarahkannya ke kanal layanan resmi, menjelaskan caranya, dan tidak mengirim dokumen melalui akun pribadi.",
      "Mengabaikan pesan itu karena masuk ke akun pribadi, bukan ke akun layanan kantor, sehingga tidak wajib Anda tanggapi.",
      "Meneruskan pertanyaannya kepada petugas kanal resmi tanpa membalas pesan warga itu di akun pribadi.",
      "Mengirimkan dokumennya melalui akun pribadi agar warga tersebut cepat terbantu dan tidak perlu menunggu."
    ],
    w: [4, 5, 2, 3, 1],
    exp: "Mengukur pemahaman batas penggunaan kanal digital. Mengarahkan ke kanal resmi tetap membantu warga sambil menjaga keamanan dokumen; mengirim dokumen lewat akun pribadi melanggar tata kelola data."
  },
  {
    id: "tkp-tik-012", sub: "TKP", topic: "tik",
    q: "Atasan meminta Anda menyajikan data kinerja unit dalam bentuk dasbor interaktif dalam dua minggu. Anda belum pernah memakai perangkat lunak yang dimaksud. Sikap Anda adalah …",
    opts: [
      "Menyanggupinya dengan menyajikan data memakai aplikasi lain yang sudah Anda kuasai dengan baik.",
      "Mengusulkan kepada atasan agar rekan lain yang lebih mahir saja yang mengerjakan dasbor tersebut.",
      "Menyanggupinya dan mempelajari perangkat lunak itu secara mandiri sampai dasbornya jadi.",
      "Menyanggupinya, belajar dari tutorial dan rekan yang paham, lalu menunjukkan draf lebih awal kepada atasan.",
      "Menyampaikan bahwa Anda tidak mampu mengerjakannya karena belum pernah mempelajari perangkat lunak itu."
    ],
    w: [3, 2, 4, 5, 1],
    exp: "Mengukur kemauan menguasai teknologi baru. Belajar dari berbagai sumber dan meminta masukan sejak dini memperbesar peluang hasil sesuai harapan; langsung menyatakan tidak mampu menutup kesempatan berkembang."
  },
  {
    id: "tkp-tik-013", sub: "TKP", topic: "tik",
    q: "Seorang rekan meninggalkan mejanya dengan aplikasi data kependudukan masih terbuka di layar, sementara ruangan sedang ramai tamu. Yang Anda lakukan …",
    opts: [
      "Mengingatkannya nanti saja pada waktu senggang bila kejadian serupa ternyata terulang di kemudian hari.",
      "Mengunci layar komputernya dan tidak merasa perlu membahas kejadian itu lagi dengan rekan tersebut.",
      "Mengunci layar komputernya, lalu mengingatkannya secara pribadi tentang risiko meninggalkan aplikasi terbuka.",
      "Membiarkannya karena komputer itu sepenuhnya menjadi tanggung jawab penggunanya dan Anda tidak berhak menyentuh perangkat orang lain.",
      "Mengawasi komputernya dari meja Anda sampai rekan tersebut kembali ke tempatnya dan menutup aplikasinya."
    ],
    w: [2, 4, 5, 1, 3],
    exp: "Mengukur kepedulian terhadap keamanan data bersama. Mengamankan layar lalu mengingatkan mencegah kebocoran saat itu dan di kemudian hari; membiarkannya membuka peluang data warga dilihat orang yang tidak berhak."
  },
  {
    id: "tkp-tik-014", sub: "TKP", topic: "tik",
    q: "Kebijakan baru instansi Anda ramai dikritik warganet. Secara pribadi Anda juga kurang setuju dan tergoda ikut berkomentar melalui akun pribadi. Sikap Anda adalah …",
    opts: [
      "Menahan diri dari komentar publik dan menyampaikan pandangan Anda melalui forum internal yang tersedia.",
      "Tidak ikut berkomentar sama sekali dan hanya mengikuti perkembangan pembicaraannya untuk mengetahui pandangan warganet.",
      "Menulis kritik terbuka karena akun pribadi sepenuhnya merupakan hak Anda sebagai warga negara.",
      "Membagikan penjelasan resmi instansi di akun Anda tanpa menambahkan opini atau komentar pribadi apa pun.",
      "Menulis komentar bernada netral yang secara halus menyiratkan ketidaksetujuan Anda terhadap kebijakan itu."
    ],
    w: [5, 3, 1, 4, 2],
    exp: "Mengukur etika ASN di ruang digital. Menyalurkan pandangan melalui forum internal tetap kritis tanpa merugikan instansi; mengkritik terbuka di media sosial melanggar etika dan menurunkan kepercayaan publik."
  },
  {
    id: "tkp-tik-015", sub: "TKP", topic: "tik",
    q: "Saat bertugas di luar kota, Anda perlu membuka dokumen dinas yang bersifat terbatas. Jaringan yang tersedia hanyalah Wi-Fi gratis di tempat umum. Yang Anda lakukan …",
    opts: [
      "Memakai Wi-Fi gratis itu karena pekerjaan Anda harus segera diselesaikan dan tidak ada pilihan jaringan lain.",
      "Menunda membuka dokumen itu sampai Anda menemukan jaringan yang lebih aman, meskipun pekerjaan menjadi sedikit tertunda.",
      "Meminta rekan di kantor mengirimkan isi dokumen itu melalui aplikasi pesan pribadi agar bisa dibaca di ponsel.",
      "Memakai koneksi pribadi dari ponsel atau VPN kantor; bila belum tersedia, menunda membuka dokumen.",
      "Membuka dokumen itu sebentar saja, lalu segera memutus koneksi dari Wi-Fi tersebut setelah selesai membaca."
    ],
    w: [1, 4, 2, 5, 3],
    exp: "Mengukur kehati-hatian mengakses data dinas. Mengupayakan koneksi aman memungkinkan pekerjaan tetap berjalan tanpa mengorbankan kerahasiaan; memakai Wi-Fi publik untuk dokumen terbatas membuka risiko penyadapan."
  },
  {
    id: "tkp-tik-016", sub: "TKP", topic: "tik",
    q: "Berkas digital di folder bersama unit Anda tidak beraturan: banyak salinan ganda dan nama berkas tidak seragam, sehingga pencarian memakan waktu. Yang Anda lakukan …",
    opts: [
      "Membiarkannya karena setiap orang sudah terbiasa mencari berkas dengan caranya sendiri selama ini.",
      "Mengusulkan aturan penamaan dan struktur folder, lalu membantu merapikannya bersama tim.",
      "Membuat salinan pribadi berkas yang sering Anda perlukan agar mudah ditemukan tanpa membuka folder bersama.",
      "Menyampaikan keluhan itu dalam rapat unit dan menunggu ada rekan atau atasan yang bersedia menindaklanjutinya.",
      "Merapikan berkas-berkas yang menjadi tanggung jawab Anda sendiri di folder bersama tersebut."
    ],
    w: [1, 5, 3, 2, 4],
    exp: "Mengukur inisiatif menata informasi digital. Menetapkan aturan bersama dan ikut merapikan menyelesaikan masalah bagi seluruh unit; membiarkannya membuat waktu kerja terus terbuang."
  },

  /* ── PROFESIONALISME ── */
  {
    id: "tkp-pro-001", sub: "TKP", topic: "profesional",
    q: "Malam hari Anda menyadari ada kesalahan angka pada laporan yang sore tadi Anda kirim kepada atasan. Laporan itu akan dipakai dalam rapat besok pagi. Yang Anda lakukan …",
    opts: [
      "Menyiapkan perbaikan dan menyampaikannya bila kesalahan itu ditanyakan atau dibahas dalam rapat besok.",
      "Membiarkannya karena kesalahan angka itu tidak terlalu mencolok dan kemungkinan besar tidak diperhatikan peserta rapat.",
      "Mengirim versi perbaikan disertai catatan singkat bahwa ada pembaruan pada laporan tersebut.",
      "Menunggu lebih dulu apakah atasan menyadari adanya kesalahan pada angka tersebut sebelum Anda bertindak.",
      "Segera memberi tahu atasan, mengirim versi perbaikan, dan menandai bagian yang berubah."
    ],
    w: [3, 1, 4, 2, 5],
    exp: "Mengukur tanggung jawab atas hasil kerja. Mengakui dan memperbaiki sebelum laporan dipakai mencegah keputusan keliru; membiarkan kesalahan mempertaruhkan kepercayaan atasan."
  },
  {
    id: "tkp-pro-002", sub: "TKP", topic: "profesional",
    q: "Dua pejabat yang berbeda memberi Anda tugas dengan tenggat pada hari yang sama. Anda memperkirakan tidak mungkin menyelesaikan keduanya dengan baik. Yang Anda lakukan …",
    opts: [
      "Mengerjakan tugas yang lebih mudah lebih dulu dan menjelaskan kendala tugas lainnya belakangan.",
      "Lembur beberapa hari untuk menyelesaikan kedua tugas itu sedekat mungkin dengan tenggat yang telah diberikan.",
      "Mengerjakan keduanya sebisanya secara bersamaan walaupun mutu hasil kedua tugas itu menjadi seadanya.",
      "Mengerjakan tugas dari atasan langsung lebih dulu sampai tuntas, baru kemudian mengerjakan tugas dari pejabat yang lain.",
      "Menyampaikan benturan itu kepada keduanya beserta usulan prioritas dan jadwal penyelesaian masing-masing."
    ],
    w: [1, 4, 2, 3, 5],
    exp: "Mengukur kemampuan mengelola prioritas. Mengomunikasikan benturan sejak awal dengan usulan solusi memberi pimpinan ruang memutuskan; memilih yang mudah lalu berdalih belakangan mengorbankan kepentingan organisasi."
  },
  {
    id: "tkp-pro-003", sub: "TKP", topic: "profesional",
    q: "Atasan meminta Anda menjadi notulis sekaligus penyusun laporan sebuah kegiatan, padahal tugas itu tidak tercantum dalam uraian jabatan Anda. Sikap Anda adalah …",
    opts: [
      "Menerimanya sambil menyampaikan bahwa Anda belum berpengalaman dan masih memerlukan bimbingan untuk mengerjakan tugas itu.",
      "Menerimanya, mempelajari apa yang dibutuhkan, dan mengatur waktu agar tugas utama tetap selesai.",
      "Menyarankan atasan menunjuk rekan lain yang lebih sesuai dan lebih berpengalaman dalam bidang tersebut.",
      "Menerimanya dengan permintaan agar sebagian tugas utama Anda dikurangi lebih dulu selama kegiatan berlangsung.",
      "Menolaknya dengan sopan karena tugas itu tidak tercantum dalam uraian jabatan yang menjadi dasar kerja Anda."
    ],
    w: [4, 5, 2, 3, 1],
    exp: "Mengukur kesediaan menerima tanggung jawab tambahan. Menerima dan mengatur waktu menunjukkan komitmen pada kebutuhan organisasi; menolak dengan alasan uraian jabatan menunjukkan sikap kaku."
  },
  {
    id: "tkp-pro-004", sub: "TKP", topic: "profesional",
    q: "Anda menjadi penanggung jawab kegiatan dinas yang jatuh pada hari yang sama dengan acara penting keluarga. Jadwal kegiatan tidak dapat diubah. Sikap Anda adalah …",
    opts: [
      "Meminta rekan menggantikan sebagian peran Anda di kegiatan itu agar Anda dapat hadir di kedua acara.",
      "Mengajukan izin tidak hadir setelah menitipkan seluruh pekerjaan kegiatan itu kepada rekan satu tim.",
      "Menuntaskan tugas sebagai penanggung jawab dan sejak awal mengatur acara keluarga agar berjalan tanpa Anda.",
      "Menghadiri acara keluarga karena keluarga tidak dapat digantikan oleh siapa pun, sedangkan pekerjaan bisa.",
      "Menjalankan tugas dinas sampai selesai, lalu menyusul ke acara keluarga bila waktunya masih memungkinkan."
    ],
    w: [3, 2, 5, 1, 4],
    exp: "Mengukur kemampuan mendahulukan tanggung jawab dinas. Menuntaskan tugas sambil mengatur urusan keluarga sejak awal menjaga keduanya secara bertanggung jawab; meninggalkan kegiatan yang Anda pimpin merugikan banyak pihak."
  },
  {
    id: "tkp-pro-005", sub: "TKP", topic: "profesional",
    q: "Dalam rapat, atasan mengkritik hasil kerja Anda dengan cukup keras di hadapan rekan-rekan. Sebagian kritik itu memang beralasan. Sikap Anda adalah …",
    opts: [
      "Menerima masukan itu, mencatat poin perbaikannya, dan segera memperbaiki hasil kerja Anda.",
      "Menjelaskan saat itu juga di hadapan peserta rapat bahwa kendala pekerjaan tersebut sebenarnya berasal dari pihak lain.",
      "Menerima masukan itu dan meminta waktu setelah rapat untuk menjelaskan pertimbangan yang Anda pakai.",
      "Merasa dipermalukan di depan rekan-rekan dan mengurangi keterlibatan Anda pada tugas-tugas berikutnya.",
      "Menerimanya dengan diam dan memperbaiki bagian yang dikritik bila kemudian diminta oleh atasan."
    ],
    w: [5, 2, 4, 1, 3],
    exp: "Mengukur keterbukaan terhadap kritik. Menjadikan kritik sebagai bahan perbaikan menunjukkan kematangan profesional; menarik diri karena tersinggung menurunkan kinerja sendiri dan tim."
  },
  {
    id: "tkp-pro-006", sub: "TKP", topic: "profesional",
    q: "Pekerjaan Anda hari ini selesai satu jam sebelum jam pulang, sedangkan beberapa rekan masih sibuk. Yang Anda lakukan …",
    opts: [
      "Bersantai di meja sambil menunggu jam pulang karena semua tugas hari ini sudah tuntas dikerjakan.",
      "Membaca bahan bacaan yang berkaitan dengan bidang tugas Anda sambil menunggu jam pulang tiba.",
      "Pulang lebih awal karena seluruh tugas Anda hari ini sudah selesai dan tidak ada lagi yang perlu dikerjakan di kantor.",
      "Menawarkan bantuan kepada rekan yang masih sibuk atau menyiapkan pekerjaan esok hari.",
      "Memeriksa ulang seluruh pekerjaan Anda hari ini dengan teliti agar tidak ada yang terlewat."
    ],
    w: [2, 3, 1, 5, 4],
    exp: "Mengukur pemanfaatan waktu kerja. Membantu rekan atau menyiapkan pekerjaan berikutnya menambah nilai bagi tim; pulang lebih awal melanggar ketentuan jam kerja."
  },
  {
    id: "tkp-pro-007", sub: "TKP", topic: "profesional",
    q: "Capaian program unit Anda di bawah target. Atasan meminta Anda “menyesuaikan” angka dalam laporan agar terlihat memenuhi target. Sikap Anda adalah …",
    opts: [
      "Menyesuaikannya karena hal itu perintah atasan dan akibatnya sepenuhnya menjadi tanggung jawab atasan.",
      "Menolak permintaan itu dengan sopan dan tetap menyajikan data capaian apa adanya dalam laporan.",
      "Menyerahkan penyusunan bagian laporan itu kepada rekan lain agar Anda tidak terlibat langsung di dalamnya.",
      "Menyampaikan dengan santun bahwa data tidak dapat diubah, lalu menawarkan penjelasan capaian dan rencana perbaikan.",
      "Meminta perintah itu dituangkan secara tertulis lebih dulu sebelum Anda bersedia mengerjakannya."
    ],
    w: [1, 4, 2, 5, 3],
    exp: "Mengukur integritas profesional. Menolak memanipulasi data sambil menawarkan jalan keluar yang jujur menjaga akuntabilitas dan tetap membantu atasan; memalsukan angka adalah pelanggaran meskipun diperintah."
  },
  {
    id: "tkp-pro-008", sub: "TKP", topic: "profesional",
    q: "Seorang rekan yang sering terlambat meminta Anda mengisikan presensinya setiap pagi. Ia beralasan rumahnya jauh. Sikap Anda adalah …",
    opts: [
      "Menolak permintaannya dengan baik-baik dan menyampaikan bahwa Anda tidak dapat membantu dalam hal itu.",
      "Membantunya sekali ini saja dan mengatakan dengan jelas bahwa Anda tidak akan mengulanginya lagi.",
      "Menghindar dengan alasan Anda sendiri sering lupa mengisi presensi pada pagi hari sehingga khawatir malah merugikannya.",
      "Membantunya karena selama ini ia juga sering membantu pekerjaan Anda ketika Anda sedang kesulitan.",
      "Menolak dengan baik, menjelaskan risikonya, dan menanyakan kendala yang membuatnya sering terlambat."
    ],
    w: [4, 2, 3, 1, 5],
    exp: "Mengukur kejujuran dan disiplin. Menolak sambil membantu mencari solusi menjaga aturan dan hubungan pertemanan; menitipkan presensi adalah pemalsuan kehadiran."
  },
  {
    id: "tkp-pro-009", sub: "TKP", topic: "profesional",
    q: "Instansi menawarkan pelatihan peningkatan kompetensi yang diadakan di luar jam kerja dan tidak bersifat wajib. Materinya berkaitan dengan tugas Anda. Sikap Anda adalah …",
    opts: [
      "Mengikutinya hanya pada sesi-sesi yang tidak berbenturan dengan acara pribadi Anda di luar jam kerja.",
      "Mengikutinya dengan sungguh-sungguh, menerapkan hasilnya, dan membagikannya kepada rekan kerja.",
      "Tidak mengikutinya karena pelatihan itu tidak diwajibkan dan diadakan di luar jam kerja Anda.",
      "Mengikutinya sampai selesai dan menerapkan hasilnya pada pekerjaan Anda sehari-hari agar kinerja pribadi meningkat.",
      "Tidak ikut, tetapi meminta salinan materinya dari rekan yang mengikuti pelatihan untuk dibaca sendiri."
    ],
    w: [3, 5, 1, 4, 2],
    exp: "Mengukur komitmen mengembangkan diri. Mengikuti, menerapkan, dan menularkan ilmu memberi manfaat terbesar bagi organisasi; melewatkan kesempatan hanya karena tidak wajib menunjukkan rendahnya dorongan belajar."
  },
  {
    id: "tkp-pro-010", sub: "TKP", topic: "profesional",
    q: "Beban kerja Anda menumpuk selama beberapa minggu. Anda mulai lelah dan menyadari mutu hasil kerja menurun. Yang Anda lakukan …",
    opts: [
      "Menurunkan standar hasil kerja untuk sementara waktu agar semua pekerjaan yang menumpuk cepat selesai.",
      "Lembur setiap hari tanpa jeda sampai seluruh pekerjaan yang menumpuk itu selesai dikerjakan.",
      "Menyusun ulang prioritas dan membicarakan beban kerja dengan atasan beserta usulan jalan keluarnya.",
      "Menyusun daftar prioritas pekerjaan dan menyelesaikannya satu per satu secara teratur tanpa mengeluh.",
      "Mengerjakan pekerjaan yang mudah lebih dulu agar terlihat ada kemajuan, sementara pekerjaan yang berat ditunda sampai sempat."
    ],
    w: [1, 3, 5, 4, 2],
    exp: "Mengukur pengelolaan diri di bawah tekanan. Menata prioritas dan berkomunikasi dengan atasan menjaga mutu secara berkelanjutan; menurunkan standar mengorbankan kualitas pekerjaan."
  },
  {
    id: "tkp-pro-011", sub: "TKP", topic: "profesional",
    q: "Anda menemukan cara mengerjakan suatu proses yang lebih cepat daripada prosedur operasional standar yang berlaku. Yang Anda lakukan …",
    opts: [
      "Mengujinya secara terbatas, lalu mengusulkannya kepada atasan sebagai bahan perbaikan prosedur.",
      "Mengajak rekan-rekan langsung memakai cara baru itu karena prosedur lama terlalu lambat dan manfaat cara baru sudah Anda rasakan.",
      "Tetap mengikuti prosedur yang berlaku dan menyimpan gagasan itu untuk disampaikan pada kesempatan lain.",
      "Menerapkannya pada pekerjaan Anda sendiri tanpa memberi tahu siapa pun di unit karena hasilnya sama saja.",
      "Menyampaikan gagasan itu secara lisan kepada atasan pada kesempatan rapat unit yang akan datang."
    ],
    w: [5, 1, 3, 2, 4],
    exp: "Mengukur inovasi yang tetap taat aturan. Menguji dan mengusulkan melalui jalur resmi membuat perbaikan dapat diterapkan secara sah; mengajak rekan meninggalkan prosedur tanpa persetujuan menimbulkan risiko dan ketidaktertiban."
  },
  {
    id: "tkp-pro-012", sub: "TKP", topic: "profesional",
    q: "Atasan Anda sedang dinas luar. Seorang tamu dari instansi lain meminta data terbatas yang pemberiannya memerlukan persetujuan atasan, dan ia mengaku sedang terburu-buru. Yang Anda lakukan …",
    opts: [
      "Memberikan data itu agar tamu tidak kecewa dan hubungan baik dengan instansinya tetap terjaga.",
      "Segera menghubungi atasan untuk meminta arahan dan menjelaskan kepada tamu bahwa data menunggu persetujuan.",
      "Mencatat permintaan tamu itu secara lengkap dan menyampaikannya ketika atasan sudah kembali.",
      "Meminta tamu datang lagi pada lain waktu, yaitu ketika atasan Anda sudah kembali dan berada di tempat.",
      "Meminta tamu menunggu sebentar dan mencoba menghubungi pejabat lain yang berwenang memberi persetujuan."
    ],
    w: [1, 5, 3, 2, 4],
    exp: "Mengukur ketaatan pada batas kewenangan. Segera meminta arahan atasan mengupayakan kebutuhan tamu tanpa melampaui wewenang; menyerahkan data terbatas tanpa persetujuan melanggar prosedur."
  },
  {
    id: "tkp-pro-013", sub: "TKP", topic: "profesional",
    q: "Target kinerja unit Anda tahun ini dinaikkan cukup tinggi dan sebagian rekan mengeluh. Sikap Anda adalah …",
    opts: [
      "Menerima target itu dan berusaha mencapainya semampu Anda dengan cara kerja yang selama ini dipakai.",
      "Bekerja seperti biasa saja karena target setinggi itu hampir mustahil dicapai oleh unit sekecil unit Anda.",
      "Menunggu penjelasan lebih lanjut dari pimpinan tentang cara mencapai target tersebut sebelum mengubah cara kerja yang sudah berjalan.",
      "Memetakan langkah untuk mencapainya, mencari dukungan yang diperlukan, dan mulai bekerja sambil melaporkan kemajuan.",
      "Ikut menyampaikan keberatan bersama rekan-rekan kepada atasan agar target tersebut diturunkan kembali."
    ],
    w: [4, 1, 3, 5, 2],
    exp: "Mengukur orientasi pada hasil. Merencanakan langkah dan segera bergerak menunjukkan sikap menghadapi tantangan; bekerja seperti biasa sama dengan menyerah sebelum mencoba."
  },
  {
    id: "tkp-pro-014", sub: "TKP", topic: "profesional",
    q: "Anda memegang kendaraan dinas. Pada akhir pekan, keluarga meminta diantar ke bandara dengan kendaraan itu karena lebih praktis. Sikap Anda adalah …",
    opts: [
      "Menjelaskan kepada keluarga bahwa kendaraan dinas hanya untuk kedinasan dan mencarikan transportasi lain.",
      "Meminta izin kepada atasan lebih dulu agar kendaraan dinas itu boleh dipakai mengantar keluarga sekali ini saja.",
      "Memakainya karena arah ke bandara kebetulan sejalan dengan rute Anda sehari-hari menuju kantor.",
      "Menolak permintaan itu dengan tegas dan meminta keluarga mengatur sendiri transportasi ke bandara tanpa melibatkan Anda.",
      "Memakainya sebentar untuk mengantar keluarga, lalu mengganti sendiri bahan bakar yang terpakai."
    ],
    w: [5, 3, 1, 4, 2],
    exp: "Mengukur ketaatan memisahkan kepentingan pribadi dari fasilitas dinas. Menolak sambil memberi pengertian dan alternatif menjaga aturan dan keharmonisan keluarga; memakai kendaraan dinas untuk urusan pribadi adalah penyalahgunaan fasilitas negara."
  },
  {
    id: "tkp-pro-015", sub: "TKP", topic: "profesional",
    q: "Dalam tugas tim, bagian Anda sudah selesai, sedangkan bagian seorang rekan tertinggal jauh dan tenggat tinggal dua hari. Yang Anda lakukan …",
    opts: [
      "Menunggu sampai rekan itu sendiri yang datang meminta bantuan kepada Anda karena khawatir ia tersinggung bila ditawari.",
      "Melaporkan kepada ketua tim bahwa bagian Anda telah selesai dan siap digabungkan dengan bagian lain.",
      "Mengingatkan bahwa keterlambatan bagian itu bukan tanggung jawab Anda karena tugas sudah dibagi rata.",
      "Menanyakan kendala yang dihadapi rekan itu dan memberinya saran untuk mempercepat pekerjaannya.",
      "Menawarkan bantuan pada bagian yang tertinggal agar hasil akhir tim selesai tepat waktu."
    ],
    w: [2, 3, 1, 4, 5],
    exp: "Mengukur tanggung jawab terhadap hasil bersama. Membantu bagian yang tertinggal memastikan tujuan tim tercapai; berlepas tangan mengabaikan bahwa keberhasilan dinilai dari hasil tim."
  },
  {
    id: "tkp-pro-016", sub: "TKP", topic: "profesional",
    q: "Anda dimutasi ke bidang yang tidak sesuai dengan latar pendidikan Anda. Sikap Anda adalah …",
    opts: [
      "Menerima penugasan sambil berharap segera dikembalikan ke bidang semula pada mutasi berikutnya.",
      "Menyampaikan keberatan kepada atasan dan meminta penugasan itu ditinjau ulang sesuai latar pendidikan.",
      "Menerima penugasan, mempelajari bidang baru secara aktif, dan meminta bimbingan rekan berpengalaman.",
      "Bekerja seperlunya saja karena bidang baru itu bukan keahlian Anda dan hasil yang kurang baik tentu dapat dimaklumi.",
      "Menerima penugasan itu dan mempelajari bidang barunya sedikit demi sedikit sambil menjalani pekerjaan."
    ],
    w: [3, 2, 5, 1, 4],
    exp: "Mengukur kesiapan ditempatkan di mana saja. Belajar secara aktif dan mencari bimbingan mempercepat penguasaan bidang baru; bekerja seperlunya merugikan unit yang membutuhkan kontribusi Anda."
  },

  /* ── ANTI RADIKALISME ── */
  {
    id: "tkp-rad-001", sub: "TKP", topic: "antiradikal",
    q: "Seorang rekan mengajak Anda mengikuti kajian tertutup. Dari ceritanya, kajian itu mengajarkan bahwa upacara bendera tidak boleh diikuti dan Pancasila bertentangan dengan agama. Sikap Anda adalah …",
    opts: [
      "Menolak dengan santun, menjelaskan bahwa Pancasila tidak bertentangan dengan agama, dan melapor bila ajakan berlanjut.",
      "Mengikutinya satu kali untuk mengetahui sendiri isi kajian yang dimaksud sebelum mengambil sikap.",
      "Menolak ajakan itu dengan santun dan memutuskan untuk tidak pernah mengikuti kajian semacam itu.",
      "Mengikutinya demi menjaga hubungan baik dengan rekan yang mengajak karena sekadar hadir tidak ada salahnya.",
      "Menghindar setiap kali diajak dengan alasan sedang banyak pekerjaan kantor yang harus diselesaikan."
    ],
    w: [5, 2, 4, 1, 3],
    exp: "Mengukur keteguhan pada ideologi negara. Menolak dengan argumen yang jernih dan siap melapor mencegah penyebaran paham itu di lingkungan kerja; ikut demi pertemanan membuka diri terhadap paparan paham yang menolak Pancasila."
  },
  {
    id: "tkp-rad-002", sub: "TKP", topic: "antiradikal",
    q: "Di grup percakapan kantor beredar pesan berantai yang menghasut kebencian terhadap pemeluk agama tertentu. Beberapa anggota mulai menanggapinya. Yang Anda lakukan …",
    opts: [
      "Meneruskannya ke grup lain sebagai bahan diskusi dengan teman-teman mengenai kebenaran isinya.",
      "Tidak menanggapi pesan itu sama sekali, tidak meneruskannya kepada siapa pun, dan menghapusnya dari ponsel Anda sendiri.",
      "Mengingatkan dengan santun di grup agar pesan itu tidak disebarkan dan melaporkannya kepada admin.",
      "Menghubungi pengirimnya secara pribadi dan memintanya menghapus pesan berantai itu dari grup kantor.",
      "Keluar dari grup percakapan itu agar Anda tidak dianggap terlibat atau menyetujui isi pesannya."
    ],
    w: [1, 3, 5, 4, 2],
    exp: "Mengukur sikap aktif menolak ujaran kebencian. Mengingatkan secara santun dan melapor menghentikan penyebaran sekaligus menjaga kerukunan; meneruskan pesan berarti ikut menyebarkan hasutan."
  },
  {
    id: "tkp-rad-003", sub: "TKP", topic: "antiradikal",
    q: "Seorang rekan menolak memberi hormat kepada bendera saat upacara dan mulai mengajak pegawai lain mengikuti sikapnya. Yang Anda lakukan …",
    opts: [
      "Menjaga jarak darinya dalam pergaulan sehari-hari agar Anda tidak dikaitkan dengan sikapnya itu.",
      "Mengingatkan rekan-rekan lain agar tidak terpengaruh oleh ajakan pegawai tersebut saat upacara.",
      "Menegurnya dengan keras di depan peserta upacara agar ia merasa malu dan pegawai lain tidak meniru.",
      "Melaporkannya kepada atasan dengan menyebutkan kejadiannya secara rinci agar ditangani sesuai aturan kepegawaian yang berlaku.",
      "Mengajaknya berdialog secara pribadi, dan meminta atasan membinanya bila ia terus mengajak pegawai lain."
    ],
    w: [2, 3, 1, 4, 5],
    exp: "Mengukur cara menyikapi rekan yang menolak simbol negara. Dialog yang dilanjutkan pembinaan melalui atasan menangani masalah secara persuasif dan sesuai jalur; mempermalukannya di depan umum cenderung memperkeras sikapnya."
  },
  {
    id: "tkp-rad-004", sub: "TKP", topic: "antiradikal",
    q: "Anda mendapati akun media sosial seorang rekan kerja berulang kali mengunggah dukungan terhadap kelompok yang melakukan kekerasan atas nama agama. Yang Anda lakukan …",
    opts: [
      "Menyebarkan tangkapan layar unggahannya di media sosial agar ia mendapat efek jera dari warganet.",
      "Menyimpan buktinya dan melaporkannya kepada atasan atau kanal aduan resmi tanpa menyebarkannya.",
      "Berhenti mengikuti akunnya agar Anda sendiri tidak ikut terpapar oleh unggahan-unggahan tersebut.",
      "Membicarakannya dengan rekan-rekan lain supaya mereka waspada terhadapnya dan tidak mudah terpengaruh oleh unggahannya.",
      "Mengingatkannya secara pribadi tentang risiko unggahan semacam itu bagi kedudukannya sebagai ASN."
    ],
    w: [1, 5, 3, 2, 4],
    exp: "Mengukur pemahaman jalur pelaporan yang benar. Dukungan terhadap kelompok kekerasan perlu ditangani pihak berwenang, sehingga melapor dengan bukti secara tertutup adalah langkah tepat; menyebarkannya di media sosial adalah main hakim sendiri."
  },
  {
    id: "tkp-rad-005", sub: "TKP", topic: "antiradikal",
    q: "Beberapa tetangga mengedarkan petisi untuk menolak kegiatan ibadah warga beragama lain di lingkungan Anda dan meminta Anda ikut menandatangani. Sikap Anda adalah …",
    opts: [
      "Menolak menandatangani petisi itu dengan santun tanpa memperpanjang pembicaraan dengan para tetangga.",
      "Menandatangani dan mengajak tetangga lain ikut mendukung petisi tersebut demi ketenangan lingkungan.",
      "Menunda memberi jawaban dengan alasan ingin mempelajari isi petisi itu lebih dulu di rumah.",
      "Menolak menandatangani, menjelaskan bahwa setiap warga berhak beribadah, dan menyarankan musyawarah.",
      "Menandatangani karena sungkan kepada para tetangga, tetapi tidak ikut dalam kegiatan penolakan lainnya."
    ],
    w: [4, 1, 3, 5, 2],
    exp: "Mengukur komitmen terhadap kebebasan beragama. Menolak sambil mengarahkan ke musyawarah melindungi hak warga dan meredam ketegangan; ikut menggalang dukungan berarti mendorong intoleransi."
  },
  {
    id: "tkp-rad-006", sub: "TKP", topic: "antiradikal",
    q: "Anda menjadi panitia sebuah acara kantor. Di tengah acara, penceramah yang diundang mulai melontarkan ujaran yang merendahkan kelompok agama lain. Yang Anda lakukan …",
    opts: [
      "Menghentikan ceramah saat itu juga dengan mematikan pengeras suara agar ujaran tersebut tidak terdengar lebih lama oleh para peserta.",
      "Menenangkan rekan-rekan yang tersinggung setelah acara selesai dan meminta mereka memakluminya.",
      "Meminta moderator mengarahkan kembali isi ceramah, lalu mengusulkan seleksi penceramah yang lebih cermat kepada ketua panitia.",
      "Mencatat kejadian itu secara rinci dan melaporkannya kepada ketua panitia setelah acara selesai.",
      "Membiarkannya sampai selesai karena acara itu akan segera berakhir dan penceramah adalah tamu undangan."
    ],
    w: [1, 3, 5, 4, 2],
    exp: "Mengukur kemampuan mencegah ujaran intoleran secara tertib. Mengarahkan melalui moderator menghentikan ujaran tanpa menimbulkan kegaduhan, disertai perbaikan ke depan; mematikan pengeras suara mempermalukan dan dapat memicu keributan."
  },
  {
    id: "tkp-rad-007", sub: "TKP", topic: "antiradikal",
    q: "Adik Anda yang masih kuliah mulai mengikuti kelompok tertutup, menjauh dari keluarga, dan menyebut pemerintah sebagai musuh yang harus dilawan. Yang Anda lakukan …",
    opts: [
      "Mengajaknya berdialog dengan sabar dan melibatkan keluarga serta tokoh agama moderat untuk mendampinginya.",
      "Membiarkannya karena ia sudah dewasa dan berhak menentukan sendiri pilihan serta pergaulannya.",
      "Mengamati perkembangannya lebih dulu selama beberapa waktu sambil mengumpulkan informasi tentang kelompok itu sebelum bertindak.",
      "Melarangnya keluar rumah dan menyita ponselnya sampai ia menunjukkan perubahan sikap yang nyata.",
      "Menasihatinya dengan tegas agar lebih berhati-hati dalam memilih kelompok pergaulan dan kegiatan di lingkungan kampusnya."
    ],
    w: [5, 1, 3, 2, 4],
    exp: "Mengukur kepedulian mencegah radikalisasi di lingkungan terdekat. Dialog, pendampingan keluarga, dan rujukan moderat membuka jalan kembali; membiarkan berarti melepas orang terdekat makin jauh terpapar."
  },
  {
    id: "tkp-rad-008", sub: "TKP", topic: "antiradikal",
    q: "Pagi hari Anda menemukan selebaran yang menyerukan penolakan terhadap dasar negara tertempel di papan pengumuman kantor. Yang Anda lakukan …",
    opts: [
      "Mencopot selebaran itu sendiri dan membuangnya ke tempat sampah agar tidak dibaca pegawai lain.",
      "Membiarkannya karena penertiban papan pengumuman merupakan tugas bagian umum, bukan tugas Anda.",
      "Melaporkan temuan itu kepada petugas keamanan kantor yang sedang berjaga agar selebaran tersebut segera diturunkan dari papan.",
      "Mendokumentasikannya, lalu melaporkannya kepada atasan dan petugas keamanan agar ditangani sesuai prosedur.",
      "Memotret dan mengunggahnya ke media sosial disertai komentar marah agar pelakunya diketahui publik."
    ],
    w: [3, 2, 4, 5, 1],
    exp: "Mengukur kewaspadaan terhadap propaganda anti-Pancasila. Dokumentasi dan laporan memungkinkan penelusuran pelaku dan pencegahan; mengunggahnya ke media sosial justru memperluas sebaran pesan itu."
  },
  {
    id: "tkp-rad-009", sub: "TKP", topic: "antiradikal",
    q: "Saat makan siang, seorang rekan berpendapat bahwa pegawai dari kelompok agama minoritas tidak pantas memimpin unit, apa pun kemampuannya. Rekan lain terdiam. Sikap Anda adalah …",
    opts: [
      "Mengalihkan topik pembicaraan ke hal lain yang lebih ringan agar suasana makan siang kembali nyaman.",
      "Menyampaikan dengan tenang bahwa jabatan ditentukan oleh kompetensi dan aturan, bukan oleh latar agama seseorang.",
      "Menyetujui pendapatnya secara sekilas agar obrolan mengenai hal itu cepat selesai dan berganti topik.",
      "Menyatakan secara singkat bahwa Anda tidak sependapat dengan pandangan tersebut, lalu melanjutkan makan.",
      "Diam saja seperti rekan-rekan lain agar tidak terjadi perdebatan yang merusak suasana makan siang."
    ],
    w: [3, 5, 1, 4, 2],
    exp: "Mengukur keberanian menolak pandangan diskriminatif. Menyanggah dengan tenang berdasarkan prinsip sistem merit meluruskan tanpa memicu konflik; menyetujuinya memberi pembenaran pada sikap intoleran."
  },
  {
    id: "tkp-rad-010", sub: "TKP", topic: "antiradikal",
    q: "Seorang kenalan mengirim tautan penggalangan dana untuk “perjuangan” sebuah kelompok yang tidak jelas badan hukumnya dan kerap menyuarakan kekerasan. Yang Anda lakukan …",
    opts: [
      "Meneruskan tautan itu ke kontak-kontak lain agar lebih banyak orang yang dapat ikut membantu.",
      "Tidak menyumbang dan mengingatkan kenalan itu agar lebih berhati-hati terhadap penggalangan dana serupa.",
      "Menyumbang sedikit saja karena sungkan menolak permintaan kenalan dan berharap dananya dipakai untuk kegiatan yang baik.",
      "Tidak menyumbang dan mengabaikan pesan dari kenalan tersebut tanpa memberikan tanggapan apa pun.",
      "Tidak menyumbang, mengingatkan kenalan itu, dan melaporkan tautan tersebut ke kanal aduan resmi."
    ],
    w: [1, 4, 2, 3, 5],
    exp: "Mengukur kewaspadaan terhadap pendanaan kelompok kekerasan. Menolak, mengingatkan, dan melapor memutus aliran dukungan; meneruskan tautan memperluas penggalangan dana yang berpotensi membiayai kekerasan."
  },
  {
    id: "tkp-rad-011", sub: "TKP", topic: "antiradikal",
    q: "Kantor Anda mewajibkan seluruh pegawai mengikuti kegiatan penguatan wawasan kebangsaan. Beberapa rekan mengajak Anda tidak hadir karena menganggapnya sekadar formalitas. Sikap Anda adalah …",
    opts: [
      "Menitipkan daftar hadir kepada rekan yang ikut, lalu mengerjakan tugas lain di ruangan Anda.",
      "Mengikuti kegiatan itu hanya sampai pengisian daftar hadir selesai, lalu kembali ke ruang kerja.",
      "Ikut tidak hadir karena sebagian besar rekan juga memilih tidak datang dan materi serupa sudah pernah Anda terima sebelumnya.",
      "Tetap mengikuti kegiatan itu sampai selesai tanpa menanggapi ajakan rekan-rekan yang memilih untuk tidak hadir.",
      "Tetap mengikutinya dengan sungguh-sungguh dan mengajak rekan ikut karena materinya berkaitan dengan peran ASN."
    ],
    w: [2, 3, 1, 4, 5],
    exp: "Mengukur komitmen kebangsaan dalam tindakan nyata. Hadir sepenuhnya dan mengajak rekan menunjukkan keteladanan; ikut membolos mengabaikan kewajiban dan meremehkan nilai kebangsaan."
  },
  {
    id: "tkp-rad-012", sub: "TKP", topic: "antiradikal",
    q: "Anda bekerja sebagai tenaga kependidikan di sekolah negeri. Seorang siswa kedapatan menyebarkan video kekerasan atas nama agama di grup kelas sambil memuji pelakunya. Yang Anda lakukan …",
    opts: [
      "Mempermalukannya di depan kelas agar siswa-siswa lain tidak berani meniru perbuatan semacam itu.",
      "Mengajak siswa itu berdialog dan berkoordinasi dengan wali kelas, guru BK, serta orang tuanya.",
      "Melaporkannya kepada kepala sekolah dan menyerahkan seluruh penanganannya karena hal itu di luar tugas tenaga kependidikan.",
      "Menyita ponselnya selama beberapa hari sebagai hukuman atas perbuatannya menyebarkan video itu.",
      "Menasihatinya secara pribadi dan memintanya segera menghapus video itu dari grup percakapan kelas."
    ],
    w: [1, 5, 3, 2, 4],
    exp: "Mengukur penanganan dini paparan paham kekerasan pada remaja. Dialog dan pendampingan bersama pihak sekolah serta orang tua menyentuh akar masalah; mempermalukan siswa dapat mendorongnya makin dekat pada kelompok tersebut."
  },
  {
    id: "tkp-rad-013", sub: "TKP", topic: "antiradikal",
    q: "Sebuah akun anonim mengundang Anda ke kanal percakapan yang berisi ajakan membenci negara dan petunjuk melakukan tindakan berbahaya. Yang Anda lakukan …",
    opts: [
      "Bergabung sebentar tanpa ikut berkomentar, sekadar ingin mengetahui isi kanal percakapan tersebut.",
      "Tidak bergabung, melaporkan akun anonim itu kepada pengelola platform, lalu menghapus undangannya dari ponsel Anda.",
      "Tidak bergabung dan melaporkan akun serta kanal itu kepada platform dan kanal aduan resmi aparat.",
      "Membagikan tautannya kepada teman-teman agar mereka melihat sendiri dan ikut berhati-hati.",
      "Memblokir akun tersebut agar tidak dapat mengirim undangan lagi, lalu melupakan kejadian itu."
    ],
    w: [2, 4, 5, 1, 3],
    exp: "Mengukur respons terhadap propaganda ekstrem di ruang digital. Melapor kepada platform dan aparat membantu penindakan tanpa memperluas jangkauan konten; membagikan tautan ikut menyebarkan materi berbahaya."
  },
  {
    id: "tkp-rad-014", sub: "TKP", topic: "antiradikal",
    q: "Seorang pegawai baru dijauhi rekan-rekan karena dicap “radikal” hanya berdasarkan cara berpakaiannya. Selama ini perilaku dan kinerjanya baik. Sikap Anda adalah …",
    opts: [
      "Bergaul dan bekerja sama dengannya secara wajar serta mengajak rekan lain menilai orang dari perilakunya.",
      "Bersikap biasa saja dan berinteraksi dengannya hanya seperlunya untuk urusan pekerjaan sehari-hari.",
      "Menyampaikan kecurigaan rekan-rekan kepada atasan agar pegawai baru itu diawasi lebih ketat.",
      "Tetap bersikap ramah kepadanya dan bekerja sama dengannya seperti dengan rekan lain tanpa mencampuri sikap mereka.",
      "Ikut menjaga jarak darinya untuk sementara sampai ia terbukti tidak bermasalah seperti yang dituduhkan."
    ],
    w: [5, 3, 1, 4, 2],
    exp: "Mengukur kemampuan membedakan kewaspadaan dari prasangka. Memperlakukan rekan secara adil dan meluruskan stigma menjaga persatuan; melaporkan seseorang tanpa dasar perilaku adalah tuduhan yang diskriminatif."
  },
  {
    id: "tkp-rad-015", sub: "TKP", topic: "antiradikal",
    q: "Unjuk rasa di depan kantor Anda mulai memanas dan beberapa orang berteriak mengajak merusak fasilitas negara. Anda sedang bertugas di ruang layanan. Yang Anda lakukan …",
    opts: [
      "Keluar menghadapi massa dan membalas teriakan mereka dengan lantang untuk membela kehormatan instansi tempat Anda bekerja.",
      "Mengajak pengunjung dan rekan-rekan berpindah ke ruangan lain yang letaknya lebih aman dari kerumunan.",
      "Menonton dari jendela dan merekam kejadiannya dengan ponsel untuk diunggah nanti sebagai informasi bagi masyarakat luas.",
      "Mengikuti prosedur pengamanan kantor, mengamankan pengunjung dan dokumen, serta berkoordinasi dengan petugas keamanan.",
      "Tetap bekerja di meja layanan seperti biasa sambil sesekali memantau situasi di luar gedung."
    ],
    w: [1, 4, 2, 5, 3],
    exp: "Mengukur ketenangan menghadapi provokasi. Mengikuti prosedur pengamanan melindungi orang dan aset negara tanpa memperkeruh keadaan; menghadapi massa dengan emosi dapat memicu kekerasan."
  },
  {
    id: "tkp-rad-016", sub: "TKP", topic: "antiradikal",
    q: "Atasan menugaskan Anda menyusun materi pengenalan nilai kebangsaan bagi pegawai baru. Selama ini kegiatan tersebut dianggap membosankan oleh peserta. Yang Anda lakukan …",
    opts: [
      "Memakai kembali materi tahun lalu yang sudah tersedia tanpa banyak perubahan agar cepat selesai.",
      "Mengusulkan agar kegiatan itu digabung dengan acara lain supaya lebih ringkas dan tidak menyita waktu.",
      "Menyusun materi sesuai pedoman yang ada dengan tambahan beberapa contoh kasus yang relevan bagi pegawai.",
      "Menyusun materi yang kontekstual dengan contoh nyata di tempat kerja dan metode diskusi agar mudah dihayati.",
      "Mengusulkan agar kegiatan itu ditiadakan saja karena kurang diminati dan dianggap membosankan peserta."
    ],
    w: [3, 2, 4, 5, 1],
    exp: "Mengukur kesungguhan menanamkan nilai kebangsaan. Mengemas materi agar relevan dan menarik membuat nilai Pancasila benar-benar dipahami; mengusulkan peniadaan melemahkan upaya pencegahan paham yang bertentangan dengan ideologi negara."
  }
]);
