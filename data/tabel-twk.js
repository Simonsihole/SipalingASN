/* SipalingASN — tabel fakta TWK
   Pembuat soal otomatis (js/gen-twk.js) merangkai soal pencocokan dari tabel ini:
   pasal ↔ isi, peristiwa ↔ tanggal, peran ↔ tokoh, wewenang ↔ lembaga,
   sikap ↔ sila, dan kata baku ↔ tidak baku.
   Menambah baris di sini langsung menambah variasi soal, tanpa mengubah kode. */
(function (root) {
  "use strict";
  var T = (root.CPNS.tabel = root.CPNS.tabel || {});

  /* [pasal, isi (klausa tanpa huruf kapital awal kecuali nama)] */
  T.pasal = [
    ["Pasal 1 ayat (1)", "Negara Indonesia ialah negara kesatuan yang berbentuk republik"],
    ["Pasal 1 ayat (2)", "kedaulatan berada di tangan rakyat dan dilaksanakan menurut Undang-Undang Dasar"],
    ["Pasal 1 ayat (3)", "Negara Indonesia adalah negara hukum"],
    ["Pasal 3 ayat (1)", "MPR berwenang mengubah dan menetapkan Undang-Undang Dasar"],
    ["Pasal 4 ayat (1)", "Presiden memegang kekuasaan pemerintahan menurut Undang-Undang Dasar"],
    ["Pasal 5 ayat (1)", "Presiden berhak mengajukan rancangan undang-undang kepada DPR"],
    ["Pasal 6A ayat (1)", "Presiden dan Wakil Presiden dipilih dalam satu pasangan secara langsung oleh rakyat"],
    ["Pasal 7", "Presiden dan Wakil Presiden memegang jabatan selama lima tahun dan sesudahnya dapat dipilih kembali dalam jabatan yang sama hanya untuk satu kali masa jabatan"],
    ["Pasal 10", "Presiden memegang kekuasaan yang tertinggi atas Angkatan Darat, Angkatan Laut, dan Angkatan Udara"],
    ["Pasal 11 ayat (1)", "Presiden dengan persetujuan DPR menyatakan perang, membuat perdamaian, dan perjanjian dengan negara lain"],
    ["Pasal 12", "Presiden menyatakan keadaan bahaya"],
    ["Pasal 13 ayat (1)", "Presiden mengangkat duta dan konsul"],
    ["Pasal 14 ayat (1)", "Presiden memberi grasi dan rehabilitasi dengan memperhatikan pertimbangan Mahkamah Agung"],
    ["Pasal 14 ayat (2)", "Presiden memberi amnesti dan abolisi dengan memperhatikan pertimbangan DPR"],
    ["Pasal 15", "Presiden memberi gelar, tanda jasa, dan lain-lain tanda kehormatan yang diatur dengan undang-undang"],
    ["Pasal 17 ayat (2)", "menteri-menteri diangkat dan diberhentikan oleh Presiden"],
    ["Pasal 18 ayat (1)", "Negara Kesatuan Republik Indonesia dibagi atas daerah-daerah provinsi, dan daerah provinsi dibagi atas kabupaten dan kota"],
    ["Pasal 20 ayat (1)", "DPR memegang kekuasaan membentuk undang-undang"],
    ["Pasal 20A ayat (1)", "DPR memiliki fungsi legislasi, fungsi anggaran, dan fungsi pengawasan"],
    ["Pasal 22 ayat (1)", "dalam hal ihwal kegentingan yang memaksa, Presiden berhak menetapkan peraturan pemerintah sebagai pengganti undang-undang"],
    ["Pasal 22E ayat (1)", "pemilihan umum dilaksanakan secara langsung, umum, bebas, rahasia, jujur, dan adil setiap lima tahun sekali"],
    ["Pasal 23A", "pajak dan pungutan lain yang bersifat memaksa untuk keperluan negara diatur dengan undang-undang"],
    ["Pasal 23E ayat (1)", "untuk memeriksa pengelolaan dan tanggung jawab tentang keuangan negara diadakan satu Badan Pemeriksa Keuangan yang bebas dan mandiri"],
    ["Pasal 24 ayat (1)", "kekuasaan kehakiman merupakan kekuasaan yang merdeka untuk menyelenggarakan peradilan guna menegakkan hukum dan keadilan"],
    ["Pasal 25A", "Negara Kesatuan Republik Indonesia adalah sebuah negara kepulauan yang berciri Nusantara"],
    ["Pasal 27 ayat (1)", "segala warga negara bersamaan kedudukannya di dalam hukum dan pemerintahan dan wajib menjunjung hukum dan pemerintahan itu"],
    ["Pasal 27 ayat (2)", "tiap-tiap warga negara berhak atas pekerjaan dan penghidupan yang layak bagi kemanusiaan"],
    ["Pasal 27 ayat (3)", "setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara"],
    ["Pasal 28", "kemerdekaan berserikat dan berkumpul, mengeluarkan pikiran dengan lisan dan tulisan ditetapkan dengan undang-undang"],
    ["Pasal 28A", "setiap orang berhak untuk hidup serta berhak mempertahankan hidup dan kehidupannya"],
    ["Pasal 28B ayat (1)", "setiap orang berhak membentuk keluarga dan melanjutkan keturunan melalui perkawinan yang sah"],
    ["Pasal 28D ayat (1)", "setiap orang berhak atas pengakuan, jaminan, perlindungan, dan kepastian hukum yang adil serta perlakuan yang sama di hadapan hukum"],
    ["Pasal 28F", "setiap orang berhak untuk berkomunikasi dan memperoleh informasi untuk mengembangkan pribadi dan lingkungan sosialnya"],
    ["Pasal 28H ayat (1)", "setiap orang berhak hidup sejahtera lahir dan batin, bertempat tinggal, mendapatkan lingkungan hidup yang baik dan sehat, serta memperoleh pelayanan kesehatan"],
    ["Pasal 28J ayat (1)", "setiap orang wajib menghormati hak asasi manusia orang lain dalam tertib kehidupan bermasyarakat, berbangsa, dan bernegara"],
    ["Pasal 29 ayat (1)", "negara berdasar atas Ketuhanan Yang Maha Esa"],
    ["Pasal 29 ayat (2)", "negara menjamin kemerdekaan tiap-tiap penduduk untuk memeluk agamanya masing-masing dan untuk beribadat menurut agamanya dan kepercayaannya itu"],
    ["Pasal 30 ayat (1)", "tiap-tiap warga negara berhak dan wajib ikut serta dalam usaha pertahanan dan keamanan negara"],
    ["Pasal 31 ayat (1)", "setiap warga negara berhak mendapat pendidikan"],
    ["Pasal 31 ayat (2)", "setiap warga negara wajib mengikuti pendidikan dasar dan pemerintah wajib membiayainya"],
    ["Pasal 31 ayat (4)", "negara memprioritaskan anggaran pendidikan sekurang-kurangnya dua puluh persen dari APBN dan APBD"],
    ["Pasal 32 ayat (1)", "negara memajukan kebudayaan nasional Indonesia di tengah peradaban dunia"],
    ["Pasal 33 ayat (1)", "perekonomian disusun sebagai usaha bersama berdasar atas asas kekeluargaan"],
    ["Pasal 33 ayat (3)", "bumi dan air dan kekayaan alam yang terkandung di dalamnya dikuasai oleh negara dan dipergunakan untuk sebesar-besar kemakmuran rakyat"],
    ["Pasal 34 ayat (1)", "fakir miskin dan anak-anak yang terlantar dipelihara oleh negara"],
    ["Pasal 35", "bendera negara Indonesia ialah Sang Merah Putih"],
    ["Pasal 36", "bahasa negara ialah Bahasa Indonesia"],
    ["Pasal 36A", "lambang negara ialah Garuda Pancasila dengan semboyan Bhinneka Tunggal Ika"],
    ["Pasal 36B", "lagu kebangsaan ialah Indonesia Raya"],
    ["Pasal 37 ayat (5)", "khusus mengenai bentuk Negara Kesatuan Republik Indonesia tidak dapat dilakukan perubahan"]
  ];

  /* [peristiwa (klausa), tanggal] */
  T.sejarah = [
    ["Budi Utomo didirikan", "20 Mei 1908"],
    ["Sumpah Pemuda diikrarkan", "28 Oktober 1928"],
    ["sidang resmi pertama BPUPKI dimulai", "29 Mei 1945"],
    ["Soekarno menyampaikan pidato dasar negara yang kini diperingati sebagai Hari Lahir Pancasila", "1 Juni 1945"],
    ["Piagam Jakarta dirumuskan oleh Panitia Sembilan", "22 Juni 1945"],
    ["PPKI dibentuk", "7 Agustus 1945"],
    ["peristiwa Rengasdengklok terjadi", "16 Agustus 1945"],
    ["Proklamasi Kemerdekaan Indonesia dibacakan", "17 Agustus 1945"],
    ["PPKI mengesahkan UUD 1945 serta memilih Presiden dan Wakil Presiden", "18 Agustus 1945"],
    ["pertempuran Surabaya yang kini diperingati sebagai Hari Pahlawan berkobar", "10 November 1945"],
    ["Perjanjian Linggarjati ditandatangani", "25 Maret 1947"],
    ["Agresi Militer Belanda I dimulai", "21 Juli 1947"],
    ["Perjanjian Renville ditandatangani", "17 Januari 1948"],
    ["Agresi Militer Belanda II dimulai", "19 Desember 1948"],
    ["Serangan Umum di Yogyakarta dilancarkan", "1 Maret 1949"],
    ["Perjanjian Roem-Royen ditandatangani", "7 Mei 1949"],
    ["Belanda mengakui kedaulatan Indonesia sebagai hasil Konferensi Meja Bundar", "27 Desember 1949"],
    ["Indonesia kembali ke bentuk negara kesatuan setelah Republik Indonesia Serikat dibubarkan", "17 Agustus 1950"],
    ["Konferensi Asia Afrika dibuka di Bandung", "18 April 1955"],
    ["Deklarasi Djuanda diumumkan", "13 Desember 1957"],
    ["Dekret Presiden yang memberlakukan kembali UUD 1945 dikeluarkan", "5 Juli 1959"],
    ["Surat Perintah Sebelas Maret dikeluarkan", "11 Maret 1966"],
    ["ASEAN didirikan melalui Deklarasi Bangkok", "8 Agustus 1967"],
    ["Presiden Soeharto menyatakan berhenti dari jabatannya", "21 Mei 1998"]
  ];

  /* [peran (kalimat tanya tanpa akhir), tokoh] */
  T.tokoh = [
    ["Naskah Proklamasi diketik oleh", "Sayuti Melik"],
    ["Bendera Pusaka Sang Saka Merah Putih dijahit oleh", "Fatmawati"],
    ["Lagu kebangsaan Indonesia Raya diciptakan oleh", "W.R. Supratman"],
    ["Lambang negara Garuda Pancasila dirancang oleh", "Sultan Hamid II"],
    ["Kitab Sutasoma, sumber semboyan Bhinneka Tunggal Ika, ditulis oleh", "Mpu Tantular"],
    ["Ketua BPUPKI adalah", "Radjiman Wedyodiningrat"],
    ["Ketua PPKI adalah", "Soekarno"],
    ["Usulan dasar negara pada sidang BPUPKI tanggal 29 Mei 1945 disampaikan oleh", "Mohammad Yamin"],
    ["Gagasan negara integralistik pada sidang BPUPKI tanggal 31 Mei 1945 disampaikan oleh", "Soepomo"],
    ["Perguruan Taman Siswa didirikan oleh", "Ki Hajar Dewantara"],
    ["Organisasi Muhammadiyah didirikan oleh", "K.H. Ahmad Dahlan"],
    ["Organisasi Nahdlatul Ulama didirikan oleh", "K.H. Hasyim Asy'ari"],
    ["Sarekat Dagang Islam didirikan oleh", "H. Samanhudi"],
    ["Deklarasi tahun 1957 yang menegaskan laut antarpulau sebagai wilayah Indonesia diumumkan oleh Perdana Menteri", "Djuanda Kartawidjaja"],
    ["Tokoh yang bersama Soekarno menandatangani naskah Proklamasi atas nama bangsa Indonesia adalah", "Mohammad Hatta"],
    ["Organisasi Budi Utomo didirikan oleh para pelajar STOVIA yang dipimpin", "dr. Soetomo"],
    ["Panglima Besar yang memimpin perang gerilya pada masa Agresi Militer Belanda II adalah", "Jenderal Soedirman"],
    ["Ketua Pemerintahan Darurat Republik Indonesia (PDRI) di Sumatera Barat adalah", "Sjafruddin Prawiranegara"]
  ];

  /* [wewenang, lembaga] */
  T.lembaga = [
    ["menguji undang-undang terhadap Undang-Undang Dasar", "Mahkamah Konstitusi"],
    ["memutus sengketa kewenangan lembaga negara yang kewenangannya diberikan oleh Undang-Undang Dasar", "Mahkamah Konstitusi"],
    ["memutus pembubaran partai politik", "Mahkamah Konstitusi"],
    ["memutus perselisihan tentang hasil pemilihan umum", "Mahkamah Konstitusi"],
    ["mengadili pada tingkat kasasi", "Mahkamah Agung"],
    ["menguji peraturan perundang-undangan di bawah undang-undang terhadap undang-undang", "Mahkamah Agung"],
    ["mengusulkan pengangkatan hakim agung", "Komisi Yudisial"],
    ["menjaga dan menegakkan kehormatan, keluhuran martabat, serta perilaku hakim", "Komisi Yudisial"],
    ["memeriksa pengelolaan dan tanggung jawab tentang keuangan negara", "Badan Pemeriksa Keuangan"],
    ["mengubah dan menetapkan Undang-Undang Dasar", "Majelis Permusyawaratan Rakyat"],
    ["melantik Presiden dan/atau Wakil Presiden", "Majelis Permusyawaratan Rakyat"],
    ["memegang kekuasaan membentuk undang-undang", "Dewan Perwakilan Rakyat"],
    ["menggunakan hak interpelasi, hak angket, dan hak menyatakan pendapat", "Dewan Perwakilan Rakyat"],
    ["mengajukan kepada DPR rancangan undang-undang yang berkaitan dengan otonomi daerah", "Dewan Perwakilan Daerah"],
    ["menetapkan peraturan pemerintah untuk menjalankan undang-undang sebagaimana mestinya", "Presiden"],
    ["memberi grasi dan rehabilitasi dengan memperhatikan pertimbangan Mahkamah Agung", "Presiden"]
  ];
  T.daftarLembaga = ["Majelis Permusyawaratan Rakyat", "Dewan Perwakilan Rakyat", "Dewan Perwakilan Daerah", "Presiden", "Mahkamah Agung", "Mahkamah Konstitusi", "Komisi Yudisial", "Badan Pemeriksa Keuangan"];

  /* hierarki peraturan perundang-undangan, dari yang tertinggi */
  T.hierarki = [
    "Undang-Undang Dasar Negara Republik Indonesia Tahun 1945",
    "Ketetapan Majelis Permusyawaratan Rakyat",
    "Undang-Undang/Peraturan Pemerintah Pengganti Undang-Undang",
    "Peraturan Pemerintah",
    "Peraturan Presiden",
    "Peraturan Daerah Provinsi",
    "Peraturan Daerah Kabupaten/Kota"
  ];

  /* sila: bunyi, lambang, dan contoh pengamalan (mengacu pada butir-butir pengamalan Pancasila) */
  T.sila = [
    { bunyi: "Ketuhanan Yang Maha Esa", lambang: "bintang", contoh: [
      "menghormati rekan yang sedang menjalankan ibadah sesuai agamanya",
      "tidak memaksakan suatu agama atau kepercayaan kepada orang lain",
      "membina kerukunan di antara sesama umat beragama dan berkepercayaan",
      "menghormati kebebasan menjalankan ibadah sesuai agama dan kepercayaan masing-masing"] },
    { bunyi: "Kemanusiaan yang adil dan beradab", lambang: "rantai", contoh: [
      "menolong korban bencana tanpa membedakan latar belakangnya",
      "memperlakukan setiap orang sesuai harkat dan martabatnya sebagai manusia",
      "tidak bertindak semena-mena terhadap orang lain",
      "mengembangkan sikap tenggang rasa dan tepa selira",
      "berani membela kebenaran dan keadilan"] },
    { bunyi: "Persatuan Indonesia", lambang: "pohon beringin", contoh: [
      "menempatkan kepentingan bangsa dan negara di atas kepentingan pribadi atau golongan",
      "rela berkorban untuk kepentingan bangsa dan negara",
      "bangga berkebangsaan Indonesia dan bertanah air Indonesia",
      "memajukan pergaulan demi persatuan dan kesatuan bangsa yang ber-Bhinneka Tunggal Ika"] },
    { bunyi: "Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan", lambang: "kepala banteng", contoh: [
      "mengutamakan musyawarah dalam mengambil keputusan untuk kepentingan bersama",
      "tidak memaksakan kehendak kepada orang lain",
      "menerima dan melaksanakan hasil keputusan musyawarah dengan iktikad baik dan rasa tanggung jawab",
      "memberikan kepercayaan kepada wakil-wakil yang dipercayai untuk melaksanakan permusyawaratan"] },
    { bunyi: "Keadilan sosial bagi seluruh rakyat Indonesia", lambang: "padi dan kapas", contoh: [
      "suka bekerja keras dan menghargai hasil karya orang lain",
      "tidak menggunakan hak milik untuk bergaya hidup mewah dan boros",
      "menjaga keseimbangan antara hak dan kewajiban",
      "suka memberi pertolongan kepada orang lain agar dapat berdiri sendiri",
      "tidak menggunakan hak milik untuk hal-hal yang merugikan kepentingan umum"] }
  ];

  /* [bentuk baku, bentuk tidak baku] menurut KBBI */
  T.baku = [
    ["apotek", "apotik"], ["analisis", "analisa"], ["aktivitas", "aktifitas"], ["antre", "antri"], ["cendekiawan", "cendikiawan"],
    ["hakikat", "hakekat"], ["izin", "ijin"], ["jadwal", "jadual"], ["karier", "karir"], ["kualitas", "kwalitas"],
    ["nasihat", "nasehat"], ["risiko", "resiko"], ["sekadar", "sekedar"], ["silakan", "silahkan"], ["sistem", "sistim"],
    ["praktik", "praktek"], ["teknik", "tehnik"], ["November", "Nopember"], ["Februari", "Pebruari"], ["kuitansi", "kwitansi"],
    ["objek", "obyek"], ["subjek", "subyek"], ["ijazah", "ijasah"], ["jenazah", "jenasah"], ["lembap", "lembab"],
    ["nakhoda", "nahkoda"], ["napas", "nafas"], ["provinsi", "propinsi"], ["respons", "respon"], ["standardisasi", "standarisasi"],
    ["telanjur", "terlanjur"], ["telantar", "terlantar"], ["frustrasi", "frustasi"], ["detail", "detil"], ["ekstrem", "ekstrim"],
    ["hierarki", "hirarki"], ["imbau", "himbau"], ["jenderal", "jendral"], ["kategori", "katagori"], ["konkret", "konkrit"],
    ["kreativitas", "kreatifitas"], ["manajemen", "managemen"], ["metode", "metoda"], ["miliar", "milyar"], ["museum", "musium"],
    ["orisinal", "orisinil"], ["paham", "faham"], ["pikir", "fikir"], ["prangko", "perangko"], ["rapor", "raport"],
    ["saraf", "syaraf"], ["sopir", "supir"], ["survei", "survey"], ["terampil", "trampil"], ["teoretis", "teoritis"],
    ["utang", "hutang"], ["zaman", "jaman"], ["andal", "handal"], ["atlet", "atlit"], ["cedera", "cidera"],
    ["definisi", "difinisi"], ["diagnosis", "diagnosa"], ["fotokopi", "fotocopy"], ["hafal", "hapal"], ["komplet", "komplit"],
    ["kuesioner", "kwesioner"], ["lubang", "lobang"], ["merek", "merk"], ["nomor", "nomer"], ["peduli", "perduli"],
    ["persentase", "prosentase"], ["sekretaris", "sekertaris"], ["takhta", "tahta"], ["efektif", "efektip"], ["esai", "esei"],
    ["legalisasi", "legalisir"], ["sentimeter", "centimeter"], ["aktif", "aktip"], ["asas", "azas"], ["baterai", "baterei"],
    ["cabai", "cabe"], ["ekspor", "eksport"], ["embus", "hembus"], ["isap", "hisap"], ["jeriken", "jerigen"],
    ["karisma", "kharisma"], ["khotbah", "khutbah"], ["kaidah", "kaedah"], ["kedaluwarsa", "kadaluarsa"], ["mangkuk", "mangkok"],
    ["masjid", "mesjid"], ["modern", "moderen"], ["rezeki", "rejeki"], ["saksama", "seksama"], ["sintesis", "sintesa"],
    ["hipotesis", "hipotesa"], ["teladan", "tauladan"], ["varietas", "varitas"], ["kompleks", "komplek"], ["autentik", "otentik"],
    ["akhlak", "ahlak"], ["amendemen", "amandemen"], ["anugerah", "anugrah"], ["interpretasi", "interprestasi"], ["tenteram", "tentram"],
    ["mengubah", "merubah"], ["memengaruhi", "mempengaruhi"], ["menerjemahkan", "menterjemahkan"], ["menyukseskan", "mensukseskan"], ["memesona", "mempesona"]
  ];
})(typeof window !== "undefined" ? window : globalThis);
