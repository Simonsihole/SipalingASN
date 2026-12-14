/*
 * BANK SOAL TWK (Tes Wawasan Kebangsaan)
 * ------------------------------------------------------------------
 * File ini berisi soal tulisan tangan (bukan soal otomatis). Anda bebas
 * menambah, mengubah, atau menghapus soal tanpa perlu membangun ulang
 * apa pun: simpan file, lalu muat ulang halaman.
 *
 * Bentuk satu soal:
 *   {
 *     id:    "twk-nas-021",        // harus unik di seluruh bank
 *     sub:   "TWK",                // selalu "TWK" di file ini
 *     topic: "nasionalisme",       // nasionalisme | integritas | belanegara | pilar | bahasa
 *     q:     "Teks soal …",        // boleh HTML ringan: <p> <b> <i> <br>
 *     opts:  ["…","…","…","…","…"],// tepat 5 pilihan, TANPA awalan A./B.
 *     ans:   2,                    // indeks pilihan benar, dihitung dari 0
 *     exp:   "Pembahasan singkat." // 1–3 kalimat
 *   }
 *
 * Catatan:
 * - Urutan pilihan diacak oleh mesin setiap sesi, jadi jangan menulis
 *   pilihan seperti "A dan B benar" atau "semua jawaban benar".
 * - Pakai kutip ganda untuk string. Kutipan di dalam teks gunakan
 *   kutip tipografis “ ” atau kutip tunggal agar sintaks tidak rusak.
 * - Soal hafalan (pasal, tanggal, tokoh, kata baku) dibuat otomatis oleh
 *   pembuat soal terpisah; file ini berisi soal berbasis kasus dan konsep.
 */
CPNS.bank.add([

  /* ======================= NASIONALISME (20) ======================= */

  {
    id: "twk-nas-001", sub: "TWK", topic: "nasionalisme",
    q: "Sebuah instansi daerah akan mengadakan seragam batik bagi pegawainya. Tersedia batik cetak impor yang lebih murah dan batik buatan perajin setempat yang sedikit lebih mahal, tetapi masih sesuai anggaran. Keputusan yang paling mencerminkan semangat nasionalisme adalah …",
    opts: [
      "memilih batik impor karena penghematan anggaran harus selalu menjadi ukuran utama setiap pengadaan",
      "memilih batik perajin setempat karena sesuai anggaran dan menghidupkan ekonomi masyarakat",
      "membatalkan pengadaan agar tidak timbul perdebatan di antara pegawai",
      "memilih batik impor lalu memberi label seolah-olah buatan perajin lokal",
      "menyerahkan pilihan kepada masing-masing pegawai tanpa ketentuan apa pun"
    ],
    ans: 1,
    exp: "Mengutamakan produk dalam negeri yang memenuhi kebutuhan dan anggaran adalah wujud cinta tanah air sekaligus menggerakkan ekonomi masyarakat. Memalsukan label atau lepas tangan justru bertentangan dengan nilai tersebut."
  },
  {
    id: "twk-nas-002", sub: "TWK", topic: "nasionalisme",
    q: "Pada 1928 para pemuda dari berbagai organisasi kedaerahan bersepakat mengikrarkan satu tanah air, satu bangsa, dan menjunjung bahasa persatuan. Nilai utama peristiwa tersebut yang paling relevan bagi aparatur negara saat ini adalah …",
    opts: [
      "menjadikan asal organisasi kedaerahan sebagai dasar utama pembagian jabatan dan tugas",
      "menghapus bahasa daerah agar bahasa persatuan semakin kuat",
      "menolak kerja sama dengan pemuda dari bangsa-bangsa lain",
      "mengutamakan kepentingan bangsa di atas kepentingan kelompok dan daerah asal",
      "menjadikan usia muda sebagai syarat utama untuk memimpin"
    ],
    ans: 3,
    exp: "Sumpah Pemuda menunjukkan kesediaan para pemuda menanggalkan ego kedaerahan demi persatuan. Bagi aparatur negara, nilainya adalah mendahulukan kepentingan bangsa, bukan menghapus bahasa daerah atau menutup diri."
  },
  {
    id: "twk-nas-003", sub: "TWK", topic: "nasionalisme",
    q: "Seseorang meyakini bangsanya paling unggul sehingga merendahkan bangsa lain dan menolak segala bentuk kerja sama internasional. Paham yang ditunjukkan orang tersebut adalah …",
    opts: ["patriotisme", "primordialisme", "kosmopolitanisme", "pluralisme", "chauvinisme"],
    ans: 4,
    exp: "Chauvinisme adalah cinta tanah air yang berlebihan hingga merendahkan bangsa lain. Nasionalisme Indonesia berlandaskan Pancasila sehingga tetap menjunjung kemanusiaan dan kerja sama antarbangsa."
  },
  {
    id: "twk-nas-004", sub: "TWK", topic: "nasionalisme",
    q: "Dalam rapat penentuan ketua tim, seorang pegawai mengusulkan calon semata-mata karena berasal dari suku yang sama dengannya, padahal ada calon lain yang lebih kompeten. Sikap tersebut bertentangan dengan semangat kebangsaan karena …",
    opts: [
      "menunjukkan keberanian menyampaikan pendapat di dalam rapat",
      "mengabaikan senioritas sebagai dasar pemilihan pemimpin",
      "menonjolkan ikatan kesukuan di atas kepentingan bersama",
      "menolak hasil musyawarah yang telah disepakati bersama",
      "mendahulukan kepentingan organisasi daripada kepentingan pribadi"
    ],
    ans: 2,
    exp: "Primordialisme yang berlebihan menempatkan ikatan suku di atas kepentingan bersama dan kompetensi. Semangat kebangsaan menuntut keputusan diambil demi kepentingan organisasi dan bangsa."
  },
  {
    id: "twk-nas-005", sub: "TWK", topic: "nasionalisme",
    q: "Seorang remaja gemar musik dan film dari luar negeri. Sikap yang paling tepat agar kegemarannya tidak melunturkan jati diri bangsa adalah …",
    opts: [
      "meninggalkan seluruh hiburan asing karena pasti merusak moral",
      "meniru gaya hidup idolanya agar dianggap mengikuti zaman",
      "menyaring pengaruhnya dengan nilai Pancasila dan tetap mencintai budaya sendiri",
      "menganggap budaya sendiri sudah ketinggalan zaman jika dibandingkan dengan budaya asing",
      "membiarkannya saja karena jati diri bangsa tidak mungkin berubah"
    ],
    ans: 2,
    exp: "Pengaruh asing tidak harus ditolak seluruhnya, tetapi disaring dengan nilai Pancasila. Sikap selektif menjaga jati diri tanpa menutup diri dari pergaulan dunia."
  },
  {
    id: "twk-nas-006", sub: "TWK", topic: "nasionalisme",
    q: "Dalam forum resmi kenegaraan di dalam negeri, seorang pejabat menyampaikan pidato dalam bahasa Indonesia meskipun ia fasih berbahasa asing. Tindakan tersebut tepat karena bahasa Indonesia berkedudukan sebagai …",
    opts: [
      "bahasa negara yang digunakan dalam komunikasi resmi kenegaraan",
      "bahasa ibu bagi seluruh warga negara Indonesia tanpa kecuali",
      "bahasa pergaulan yang menggantikan kedudukan bahasa daerah",
      "bahasa internasional yang telah diakui oleh semua negara",
      "bahasa ilmiah yang hanya dipakai di lembaga pendidikan"
    ],
    ans: 0,
    exp: "Bahasa Indonesia berkedudukan sebagai bahasa negara sehingga digunakan dalam komunikasi resmi kenegaraan. Kedudukan itu tidak menghapus bahasa daerah dan tidak melarang penguasaan bahasa asing."
  },
  {
    id: "twk-nas-007", sub: "TWK", topic: "nasionalisme",
    q: "Menjelang upacara di kantornya, Dodi melihat bendera Merah Putih yang akan dikibarkan sudah robek dan warnanya pudar. Tindakan yang paling tepat dilakukan Dodi adalah …",
    opts: [
      "membiarkannya dikibarkan karena upacara tidak boleh tertunda",
      "menjahit sendiri bagian yang robek sesaat sebelum dikibarkan",
      "mendiamkannya karena hal itu merupakan tanggung jawab petugas",
      "melaporkan kepada panitia agar diganti dengan bendera yang layak",
      "mengunggah fotonya ke media sosial agar instansinya mendapat teguran"
    ],
    ans: 3,
    exp: "Bendera Negara adalah lambang kedaulatan dan kehormatan; bendera yang rusak, robek, atau luntur tidak boleh dikibarkan. Melapor agar diganti menunjukkan kepedulian tanpa mempermalukan pihak lain."
  },
  {
    id: "twk-nas-008", sub: "TWK", topic: "nasionalisme",
    q: "Berdirinya organisasi pergerakan pada awal abad ke-20 dipandang sebagai tonggak kebangkitan nasional. Perubahan corak perjuangan yang ditandai oleh masa tersebut adalah …",
    opts: [
      "dari perjuangan melalui diplomasi menuju perlawanan bersenjata",
      "dari perlawanan fisik yang bersifat kedaerahan menuju perjuangan melalui organisasi modern",
      "dari perjuangan yang bersifat nasional menuju perjuangan kedaerahan",
      "dari kerja sama dengan pemerintah kolonial menuju sikap menutup diri sepenuhnya dari dunia luar",
      "dari gerakan kaum terpelajar menuju gerakan yang dipimpin para raja"
    ],
    ans: 1,
    exp: "Kebangkitan nasional menandai peralihan dari perlawanan fisik yang bersifat kedaerahan ke perjuangan melalui organisasi modern yang menumbuhkan kesadaran kebangsaan."
  },
  {
    id: "twk-nas-009", sub: "TWK", topic: "nasionalisme",
    q: "Ketika terjadi bencana di provinsi lain, sekelompok pegawai menggalang bantuan tanpa memandang suku dan agama para korban. Tindakan itu terutama mencerminkan nilai …",
    opts: [
      "kepatuhan terhadap perintah atasan langsung",
      "kebanggaan terhadap daerah asal masing-masing",
      "persaingan sehat di antara instansi pemerintah",
      "kemandirian dalam memenuhi kebutuhan sendiri",
      "persatuan dan solidaritas sebagai sesama anak bangsa"
    ],
    ans: 4,
    exp: "Membantu korban bencana tanpa memandang latar belakang menunjukkan rasa senasib sepenanggungan sebagai satu bangsa, yang menjadi inti persatuan Indonesia."
  },
  {
    id: "twk-nas-010", sub: "TWK", topic: "nasionalisme",
    q: "Seorang peneliti Indonesia yang bekerja di luar negeri memilih membagikan ilmunya melalui kolaborasi riset dengan perguruan tinggi di tanah air. Bentuk nasionalisme yang ditunjukkannya adalah …",
    opts: [
      "berkontribusi bagi kemajuan bangsa sesuai keahlian yang dimiliki",
      "menolak pengaruh ilmu pengetahuan yang berasal dari negara lain",
      "mengutamakan karier pribadi di atas kepentingan masyarakat umum",
      "menunjukkan keunggulan bangsa dengan merendahkan bangsa lain",
      "melepaskan identitas kebangsaan demi pergaulan global"
    ],
    ans: 0,
    exp: "Nasionalisme tidak diukur dari tempat tinggal, tetapi dari kontribusi nyata bagi kemajuan bangsa sesuai bidang dan keahlian masing-masing."
  },
  {
    id: "twk-nas-011", sub: "TWK", topic: "nasionalisme",
    q: "Menjelang pemilihan kepala daerah, warga sebuah kampung berbeda pilihan politik. Sikap yang paling menjaga persatuan adalah …",
    opts: [
      "menghindari tetangga yang berbeda pilihan sampai pemilihan selesai",
      "membujuk tetangga agar mengikuti pilihan mayoritas warga kampung",
      "menghormati pilihan masing-masing dan tetap rukun dalam kegiatan warga",
      "tidak menggunakan hak pilih agar tidak terlibat dalam perbedaan",
      "membicarakan kekurangan calon lain di grup percakapan warga"
    ],
    ans: 2,
    exp: "Perbedaan pilihan politik adalah hal wajar dalam demokrasi. Persatuan terjaga jika warga saling menghormati dan tetap bekerja sama dalam kehidupan sehari-hari."
  },
  {
    id: "twk-nas-012", sub: "TWK", topic: "nasionalisme",
    q: "Tim olahraga Indonesia kalah dalam pertandingan internasional. Sebagian pendukung lalu melontarkan hinaan bernada rasial kepada pemain lawan di media sosial. Penilaian yang tepat terhadap tindakan tersebut adalah …",
    opts: [
      "wajar sebagai bentuk dukungan kepada tim nasional",
      "tidak tepat karena cinta tanah air tidak membenarkan perendahan martabat bangsa lain",
      "tepat karena dapat menurunkan mental pemain lawan pada pertandingan-pertandingan berikutnya",
      "tidak tepat hanya apabila dilakukan oleh seorang pejabat publik",
      "wajar selama dilakukan dengan akun yang tidak mencantumkan nama asli"
    ],
    ans: 1,
    exp: "Nasionalisme Indonesia menjunjung kemanusiaan yang adil dan beradab. Mendukung tim nasional tidak boleh diwujudkan dengan merendahkan martabat bangsa lain."
  },
  {
    id: "twk-nas-013", sub: "TWK", topic: "nasionalisme",
    q: "Menjelang proklamasi, golongan muda mendesak agar kemerdekaan segera diumumkan, sedangkan golongan tua menghendaki pembahasan melalui badan yang telah dibentuk. Perbedaan itu akhirnya diselesaikan dengan kesepakatan bersama. Nilai yang dapat diteladani dari peristiwa tersebut adalah …",
    opts: [
      "golongan muda harus selalu tunduk kepada kehendak golongan tua",
      "keputusan penting sebaiknya diambil oleh satu orang pemimpin saja",
      "desakan disertai paksaan merupakan cara terbaik mencapai tujuan",
      "perbedaan pandangan diselesaikan melalui musyawarah demi tujuan bersama",
      "kemerdekaan pada dasarnya merupakan pemberian dari bangsa lain"
    ],
    ans: 3,
    exp: "Perbedaan pandangan golongan muda dan golongan tua menjelang proklamasi berakhir dengan kesepakatan. Hal itu meneladankan musyawarah dan pengutamaan tujuan bersama."
  },
  {
    id: "twk-nas-014", sub: "TWK", topic: "nasionalisme",
    q: "Menjelang pengesahan dasar negara, rumusan sila pertama dalam Piagam Jakarta diubah menjadi “Ketuhanan Yang Maha Esa” setelah ada keberatan dari wakil Indonesia bagian timur. Peristiwa itu menunjukkan sikap para pendiri bangsa yang …",
    opts: [
      "mengutamakan persatuan bangsa di atas kepentingan golongan",
      "mengabaikan aspirasi kelompok yang jumlahnya paling besar",
      "menolak peran agama dalam kehidupan berbangsa dan bernegara",
      "mengikuti tekanan dari pemerintah pendudukan pada masa itu",
      "menunda penetapan dasar negara sampai waktu yang tidak ditentukan"
    ],
    ans: 0,
    exp: "Perubahan rumusan sila pertama menjelang pengesahan dasar negara menunjukkan kebesaran jiwa para pendiri bangsa yang mendahulukan persatuan seluruh rakyat Indonesia."
  },
  {
    id: "twk-nas-015", sub: "TWK", topic: "nasionalisme",
    q: "Sebuah tarian tradisional Indonesia ditampilkan dalam iklan pariwisata negara lain tanpa menyebut asalnya. Respons warga negara yang paling konstruktif adalah …",
    opts: [
      "menyerang akun media sosial warga negara tersebut dengan kata-kata kasar",
      "membiarkannya karena budaya pada dasarnya milik semua orang",
      "memboikot seluruh produk negara tersebut tanpa mencari kejelasan",
      "menunggu pemerintah bertindak tanpa perlu ikut peduli",
      "melestarikan tarian itu dan mendukung promosinya melalui jalur resmi"
    ],
    ans: 4,
    exp: "Respons konstruktif adalah melestarikan dan mempromosikan budaya sendiri serta menempuh jalur resmi. Caci maki atau sikap masa bodoh tidak melindungi warisan budaya."
  },
  {
    id: "twk-nas-016", sub: "TWK", topic: "nasionalisme",
    q: "Sebagai pelaku usaha, Bu Sari selalu melaporkan penghasilan dan membayar pajak tepat waktu meskipun ada tawaran untuk merekayasa laporan. Tindakan Bu Sari merupakan wujud cinta tanah air karena …",
    opts: [
      "pembayar pajak berhak memperoleh perlakuan istimewa dari pemerintah",
      "pajak hanya diwajibkan bagi pelaku usaha yang berskala besar",
      "pajak menjadi sumber pembiayaan pembangunan untuk kepentingan bersama",
      "membayar pajak membebaskan warga dari kewajiban lainnya",
      "laporan pajak yang benar pasti meningkatkan keuntungan usaha"
    ],
    ans: 2,
    exp: "Pajak membiayai pembangunan dan pelayanan publik. Kepatuhan membayar pajak dengan jujur merupakan kontribusi nyata warga negara bagi bangsanya."
  },
  {
    id: "twk-nas-017", sub: "TWK", topic: "nasionalisme",
    q: "Seorang dokter muda bersedia ditempatkan di daerah terpencil yang jauh dari kota kelahirannya. Sikap tersebut mencerminkan pemahaman bahwa …",
    opts: [
      "daerah terpencil lebih penting daripada daerah perkotaan",
      "seluruh wilayah Indonesia satu kesatuan yang warganya berhak dilayani setara",
      "penempatan di daerah terpencil pasti menjamin kenaikan pangkat dan jabatan yang lebih cepat",
      "pengabdian hanya bernilai apabila dilakukan di luar daerah asal",
      "tenaga kesehatan tidak diperkenankan memilih tempat bekerja"
    ],
    ans: 1,
    exp: "Kesediaan mengabdi di mana pun mencerminkan pandangan bahwa seluruh wilayah Indonesia satu kesatuan dan setiap warga berhak atas pelayanan yang setara."
  },
  {
    id: "twk-nas-018", sub: "TWK", topic: "nasionalisme",
    q: "Seorang pegawai menganggap upacara peringatan hari kemerdekaan hanya formalitas sehingga ia sering mencari alasan untuk tidak hadir. Pandangan yang paling tepat untuk meluruskan sikap tersebut adalah …",
    opts: [
      "upacara wajib diikuti semata-mata agar tidak dikenai sanksi",
      "kehadiran dalam setiap upacara menjadi satu-satunya ukuran nasionalisme seorang pegawai",
      "upacara cukup diwakili oleh pegawai yang masih baru",
      "upacara merupakan sarana mengenang perjuangan dan meneguhkan komitmen kebangsaan",
      "upacara tidak diperlukan selama pekerjaan kantor terselesaikan"
    ],
    ans: 3,
    exp: "Upacara bukan tujuan, melainkan sarana menumbuhkan penghargaan atas perjuangan dan meneguhkan komitmen kebangsaan. Nasionalisme tetap harus diwujudkan dalam kerja sehari-hari."
  },
  {
    id: "twk-nas-019", sub: "TWK", topic: "nasionalisme",
    q: "Di grup percakapan alumni, seorang anggota membagikan lelucon yang merendahkan suku tertentu. Tanggapan yang paling tepat adalah …",
    opts: [
      "mengingatkan dengan santun bahwa lelucon itu dapat melukai orang lain",
      "ikut menertawakannya agar suasana grup tetap terasa akrab",
      "membalasnya dengan lelucon tentang suku si pengirim",
      "keluar dari grup tanpa memberi penjelasan apa pun",
      "menyebarkan tangkapan layarnya ke grup lain agar pengirim merasa dipermalukan"
    ],
    ans: 0,
    exp: "Menegur dengan santun menjaga persaudaraan sekaligus menghentikan konten yang merendahkan. Membalas atau mempermalukan justru memperbesar perpecahan."
  },
  {
    id: "twk-nas-020", sub: "TWK", topic: "nasionalisme",
    q: "Indonesia aktif mengirim pasukan pemelihara perdamaian di bawah bendera Perserikatan Bangsa-Bangsa. Kebijakan tersebut merupakan pelaksanaan tujuan negara dalam Pembukaan UUD NRI Tahun 1945, yaitu …",
    opts: [
      "memajukan kesejahteraan umum",
      "mencerdaskan kehidupan bangsa",
      "melindungi segenap bangsa Indonesia dan seluruh tumpah darah Indonesia",
      "membentuk susunan pemerintahan negara yang berkedaulatan rakyat",
      "ikut melaksanakan ketertiban dunia"
    ],
    ans: 4,
    exp: "Pengiriman pasukan perdamaian melaksanakan tujuan negara yang keempat dalam Pembukaan UUD NRI Tahun 1945, yaitu ikut melaksanakan ketertiban dunia berdasarkan kemerdekaan, perdamaian abadi, dan keadilan sosial."
  },

  /* ======================== INTEGRITAS (20) ======================== */

  {
    id: "twk-int-001", sub: "TWK", topic: "integritas",
    q: "Setelah izin usahanya terbit sesuai prosedur, seorang pemohon mengirim bingkisan mahal ke rumah petugas sebagai ucapan terima kasih. Langkah yang paling tepat dilakukan petugas tersebut adalah …",
    opts: [
      "menerimanya karena diberikan setelah pelayanan selesai",
      "menerimanya lalu membagikannya kepada rekan satu ruangan",
      "menyimpannya tanpa pernah dipakai agar tidak menyinggung perasaan pihak pemberi",
      "menolaknya atau melaporkannya kepada unit pengendalian gratifikasi",
      "membalasnya dengan bingkisan lain yang nilainya setara"
    ],
    ans: 3,
    exp: "Pemberian yang berhubungan dengan jabatan termasuk gratifikasi yang harus ditolak. Jika tidak dapat ditolak, penerima wajib melaporkannya sesuai ketentuan agar tidak dianggap suap."
  },
  {
    id: "twk-int-002", sub: "TWK", topic: "integritas",
    q: "Pak Hadi menjadi anggota panitia pengadaan. Salah satu peserta tender ternyata perusahaan milik adik kandungnya. Tindakan yang paling sesuai dengan prinsip integritas adalah …",
    opts: [
      "tetap menilai secara objektif tanpa memberi tahu siapa pun",
      "menyatakan adanya benturan kepentingan dan mundur dari proses penilaian tender itu",
      "meminta adiknya menurunkan harga agar pantas dimenangkan",
      "menyerahkan penilaian kepada anggota lain, tetapi tetap ikut memutuskan pemenang",
      "menggugurkan perusahaan adiknya agar tidak timbul kecurigaan"
    ],
    ans: 1,
    exp: "Benturan kepentingan harus diungkapkan dan pejabat yang bersangkutan tidak ikut mengambil keputusan. Diam-diam menilai atau menggugurkan tanpa dasar sama-sama mencederai objektivitas."
  },
  {
    id: "twk-int-003", sub: "TWK", topic: "integritas",
    q: "Seorang pegawai melaporkan atasannya yang memerintahkan penggelembungan biaya perjalanan dinas melalui saluran pengaduan resmi, meskipun ia tahu ada risiko dikucilkan. Nilai antikorupsi yang paling menonjol dari tindakannya adalah …",
    opts: ["sederhana", "mandiri", "berani", "kerja keras", "disiplin"],
    ans: 2,
    exp: "Melaporkan pelanggaran dengan menanggung risiko pribadi menunjukkan nilai berani, yakni berani menyatakan dan membela kebenaran."
  },
  {
    id: "twk-int-004", sub: "TWK", topic: "integritas",
    q: "Nilai mandiri sebagai salah satu nilai antikorupsi paling tepat tercermin pada tindakan …",
    opts: [
      "menyelesaikan laporan sendiri tanpa menggantungkan diri pada orang lain",
      "menolak bekerja dalam tim agar hasilnya murni milik sendiri",
      "mengambil keputusan tanpa pernah mendengarkan masukan",
      "menggunakan fasilitas kantor agar tidak membebani keluarga dalam memenuhi keperluannya",
      "menunggu arahan rinci sebelum memulai setiap pekerjaan"
    ],
    ans: 0,
    exp: "Mandiri berarti mampu menyelesaikan tanggung jawab tanpa bergantung pada orang lain. Mandiri tidak sama dengan menolak kerja sama atau menutup diri dari masukan."
  },
  {
    id: "twk-int-005", sub: "TWK", topic: "integritas",
    q: "Menjelang pemilihan umum, seorang aparatur sipil negara diminta kerabatnya yang menjadi calon anggota legislatif untuk mengunggah foto dukungan di akun media sosial pribadinya. Sikap yang tepat adalah …",
    opts: [
      "mengunggahnya karena akun tersebut milik pribadi",
      "mengunggahnya di luar jam kerja dan di luar kantor agar tidak dianggap melanggar aturan",
      "meminta rekan kerja mengunggahnya sebagai pengganti",
      "mengunggahnya lalu menghapusnya setelah beberapa hari",
      "menolak karena aparatur wajib netral dan tidak berpihak kepada peserta pemilu"
    ],
    ans: 4,
    exp: "Aparatur sipil negara wajib menjaga netralitas, termasuk di media sosial pribadi. Menunjukkan dukungan kepada peserta pemilu merupakan pelanggaran netralitas kapan pun dilakukan."
  },
  {
    id: "twk-int-006", sub: "TWK", topic: "integritas",
    q: "Rudi sering membawa pulang kertas dan alat tulis kantor untuk keperluan sekolah anaknya dengan alasan nilainya kecil. Penilaian yang tepat atas tindakan Rudi adalah …",
    opts: [
      "dapat dibenarkan karena nilainya kecil sehingga tidak merugikan keuangan negara secara berarti",
      "tidak dapat dibenarkan karena memakai barang milik negara untuk kepentingan pribadi",
      "wajar sebagai tambahan kesejahteraan bagi pegawai",
      "dapat dibenarkan apabila atasan langsung tidak melarangnya",
      "hanya keliru apabila dilakukan pada saat jam kerja"
    ],
    ans: 1,
    exp: "Barang milik negara hanya boleh digunakan untuk kepentingan dinas. Sekecil apa pun nilainya, penggunaan untuk keperluan pribadi adalah perilaku koruptif yang merusak integritas."
  },
  {
    id: "twk-int-007", sub: "TWK", topic: "integritas",
    q: "Target kegiatan Anda baru tercapai 70 persen, sementara atasan berharap laporan menunjukkan capaian penuh agar unit terlihat baik. Tindakan yang paling berintegritas adalah …",
    opts: [
      "menuliskan capaian penuh lalu mengejar kekurangannya secara diam-diam",
      "menunda laporan sampai capaian benar-benar penuh tanpa pemberitahuan",
      "meminta rekan lain yang menandatangani laporan tersebut",
      "menuliskan angka perkiraan yang mendekati harapan atasan",
      "melaporkan capaian sebenarnya disertai kendala dan rencana perbaikan"
    ],
    ans: 4,
    exp: "Kejujuran menuntut data dilaporkan apa adanya. Menyertakan kendala dan rencana perbaikan menunjukkan tanggung jawab tanpa memanipulasi informasi."
  },
  {
    id: "twk-int-008", sub: "TWK", topic: "integritas",
    q: "Seorang bendahara mencatat setiap pengeluaran, menyimpan bukti transaksi, dan siap diperiksa kapan saja. Perilaku tersebut paling sesuai dengan nilai dasar aparatur sipil negara, yaitu …",
    opts: ["Akuntabel", "Harmonis", "Adaptif", "Kolaboratif", "Berorientasi Pelayanan"],
    ans: 0,
    exp: "Akuntabel berarti bertanggung jawab atas kepercayaan yang diberikan, antara lain dengan mengelola keuangan dan barang milik negara secara cermat, jujur, dan dapat diperiksa."
  },
  {
    id: "twk-int-009", sub: "TWK", topic: "integritas",
    q: "Seorang aparatur menolak membocorkan dokumen rahasia negara kepada pihak luar meskipun ditawari imbalan besar. Nilai dasar aparatur sipil negara yang paling tercermin adalah …",
    opts: ["Adaptif", "Kompeten", "Loyal", "Harmonis", "Kolaboratif"],
    ans: 2,
    exp: "Loyal berarti berdedikasi dan mengutamakan kepentingan bangsa dan negara, termasuk menjaga rahasia jabatan dan rahasia negara."
  },
  {
    id: "twk-int-010", sub: "TWK", topic: "integritas",
    q: "Tika rutin mengikuti pelatihan untuk meningkatkan keahliannya dan bersedia mengajari rekan yang belum paham agar kualitas kerja unitnya meningkat. Nilai dasar aparatur sipil negara yang paling tercermin adalah …",
    opts: ["Loyal", "Harmonis", "Akuntabel", "Kompeten", "Berorientasi Pelayanan"],
    ans: 3,
    exp: "Kompeten berarti terus belajar dan mengembangkan kapabilitas: meningkatkan kompetensi diri, membantu orang lain belajar, dan bekerja dengan kualitas terbaik."
  },
  {
    id: "twk-int-011", sub: "TWK", topic: "integritas",
    q: "Seorang rekan meminta Anda merekam kehadirannya di mesin presensi karena ia akan datang terlambat. Sikap yang paling tepat adalah …",
    opts: [
      "menolak dengan baik dan menyarankannya menyampaikan keterlambatan kepada atasan",
      "membantunya sekali saja karena ia sering menolong Anda",
      "membantunya asalkan ia berjanji tidak akan mengulangi",
      "menolak, lalu menceritakan permintaannya kepada pegawai lain agar ia mendapat pelajaran",
      "membantunya karena keterlambatan bukan pelanggaran berat"
    ],
    ans: 0,
    exp: "Memalsukan kehadiran adalah ketidakjujuran meskipun tampak sepele. Menolak dengan baik sambil memberi jalan keluar yang benar menjaga integritas dan hubungan kerja."
  },
  {
    id: "twk-int-012", sub: "TWK", topic: "integritas",
    q: "Di loket pelayanan, seorang warga menyodorkan sejumlah uang agar berkasnya didahulukan. Respons petugas yang paling tepat adalah …",
    opts: [
      "menerima karena warga memberikannya dengan sukarela",
      "menolak uangnya, tetapi tetap mendahulukan berkas warga itu sebagai bentuk pelayanan prima",
      "menolak dengan sopan dan menjelaskan bahwa layanan diproses sesuai urutan",
      "menerima lalu menyerahkannya ke kas kebersamaan pegawai",
      "meminta warga menyerahkannya di luar lingkungan kantor"
    ],
    ans: 2,
    exp: "Menerima uang untuk mendahulukan layanan adalah suap atau pungutan liar. Petugas harus menolak dan tetap melayani sesuai prosedur serta urutan yang berlaku bagi semua warga."
  },
  {
    id: "twk-int-013", sub: "TWK", topic: "integritas",
    q: "Seorang kepala dinas mengumumkan realisasi anggaran dan hasil program di situs resmi serta membuka kanal pengaduan masyarakat. Prinsip tata kelola pemerintahan yang terutama diterapkan adalah …",
    opts: [
      "efisiensi dan efektivitas",
      "desentralisasi dan dekonsentrasi",
      "netralitas dan loyalitas",
      "kepastian hukum dan proporsionalitas",
      "transparansi dan akuntabilitas"
    ],
    ans: 4,
    exp: "Membuka informasi anggaran kepada publik adalah transparansi, sedangkan kesediaan mempertanggungjawabkan hasil dan menerima pengaduan adalah akuntabilitas."
  },
  {
    id: "twk-int-014", sub: "TWK", topic: "integritas",
    q: "Penyelenggara negara diwajibkan melaporkan harta kekayaannya secara berkala. Tujuan utama kewajiban tersebut adalah …",
    opts: [
      "menentukan besaran tunjangan jabatan yang akan diterima",
      "menjadi dasar pengenaan pajak penghasilan bagi pejabat",
      "membatasi jumlah harta yang boleh dimiliki seorang pejabat selama masa jabatannya",
      "mencegah korupsi melalui keterbukaan dan pengawasan atas kewajaran harta pejabat",
      "menjadi syarat untuk memperoleh kenaikan pangkat istimewa"
    ],
    ans: 3,
    exp: "Pelaporan harta kekayaan adalah instrumen pencegahan korupsi: kewajaran pertambahan harta penyelenggara negara dapat dipantau secara terbuka."
  },
  {
    id: "twk-int-015", sub: "TWK", topic: "integritas",
    q: "Pada jam kerja, sekelompok pegawai rutin meninggalkan kantor untuk urusan pribadi tanpa izin dan baru kembali menjelang jam pulang. Dari sudut pandang integritas, perilaku tersebut merupakan …",
    opts: [
      "hak pegawai selama pekerjaannya tetap terselesaikan",
      "pelanggaran disiplin dan tanggung jawab atas waktu kerja",
      "bentuk keseimbangan antara pekerjaan dan kehidupan pribadi",
      "kebiasaan yang wajar apabila dilakukan bersama-sama",
      "urusan pribadi yang tidak berkaitan dengan integritas"
    ],
    ans: 1,
    exp: "Jam kerja dibayar oleh negara untuk melayani masyarakat. Menyalahgunakannya tanpa izin melanggar nilai disiplin dan tanggung jawab, sering disebut korupsi waktu."
  },
  {
    id: "twk-int-016", sub: "TWK", topic: "integritas",
    q: "Seorang rekanan menjanjikan sejumlah uang kepada pejabat agar perusahaannya dimenangkan dalam lelang, dan pejabat itu menyanggupinya. Perbuatan tersebut tergolong …",
    opts: [
      "gratifikasi, karena merupakan pemberian tanpa kesepakatan apa pun",
      "pemerasan, karena pejabat memaksa rekanan untuk membayar",
      "penggelapan, karena menyangkut uang yang dikuasai karena jabatan",
      "benturan kepentingan, karena rekanan memiliki hubungan keluarga",
      "suap, karena ada kesepakatan untuk memengaruhi keputusan jabatan"
    ],
    ans: 4,
    exp: "Suap ditandai adanya kesepakatan antara pemberi dan penerima agar pejabat berbuat sesuatu yang berkaitan dengan jabatannya. Dalam kasus ini tidak ada paksaan (pemerasan) maupun penguasaan uang karena jabatan (penggelapan)."
  },
  {
    id: "twk-int-017", sub: "TWK", topic: "integritas",
    q: "Dalam menyusun karya tulis untuk kenaikan jabatan, Dina menemukan makalah orang lain yang sangat sesuai dengan topiknya. Tindakan yang mencerminkan integritas adalah …",
    opts: [
      "menggunakannya sebagai rujukan dengan mencantumkan sumbernya secara jelas",
      "menyalin sebagian besar isinya dengan mengganti judul",
      "menerjemahkannya ke bahasa lain agar tidak terdeteksi",
      "meminta penulisnya mencantumkan nama Dina sebagai penulis kedua",
      "menggabungkan beberapa makalah tanpa menyebut sumbernya"
    ],
    ans: 0,
    exp: "Kejujuran akademik menuntut pengakuan atas karya orang lain melalui pencantuman sumber. Menyalin atau menyamarkan karya orang lain adalah plagiarisme."
  },
  {
    id: "twk-int-018", sub: "TWK", topic: "integritas",
    q: "Sebuah sekolah membuka kantin tanpa penjaga: pembeli mengambil barang, membayar, dan mengambil uang kembalian sendiri. Tujuan utama program tersebut adalah …",
    opts: [
      "mengurangi biaya untuk membayar penjaga kantin",
      "menanamkan kejujuran dan tanggung jawab melalui pembiasaan",
      "menguji siswa yang paling pandai dalam berhitung",
      "meningkatkan keuntungan koperasi sekolah",
      "menggantikan pelajaran pendidikan kewarganegaraan"
    ],
    ans: 1,
    exp: "Kantin kejujuran adalah sarana pendidikan antikorupsi: siswa dibiasakan berlaku jujur dan bertanggung jawab meskipun tidak diawasi."
  },
  {
    id: "twk-int-019", sub: "TWK", topic: "integritas",
    q: "Seorang pegawai menemukan kelebihan pembayaran tunjangan di rekeningnya akibat kesalahan sistem, dan tidak ada orang lain yang mengetahuinya. Tindakan yang paling tepat adalah …",
    opts: [
      "menyimpannya sampai ada pemberitahuan dari bagian keuangan",
      "menggunakannya dahulu lalu menggantinya apabila ditagih",
      "menyumbangkannya untuk kegiatan sosial di kantor",
      "melaporkan kelebihan itu kepada bagian keuangan dan mengembalikannya",
      "mendiamkannya karena kesalahan bukan berasal dari dirinya"
    ],
    ans: 3,
    exp: "Integritas berarti berbuat benar meskipun tidak ada yang mengawasi. Uang yang bukan haknya harus dilaporkan dan dikembalikan, bukan dipakai atau dialihkan."
  },
  {
    id: "twk-int-020", sub: "TWK", topic: "integritas",
    q: "Pernyataan yang paling tepat menjelaskan mengapa korupsi digolongkan sebagai kejahatan luar biasa adalah …",
    opts: [
      "pelakunya selalu berasal dari kalangan pejabat tinggi negara yang memiliki kekuasaan besar",
      "kerugiannya hanya dapat dihitung oleh lembaga khusus",
      "dampaknya luas dan sistemik karena merampas hak ekonomi dan sosial masyarakat",
      "perbuatannya selalu disertai kekerasan terhadap korban",
      "pelakunya tidak dapat diadili oleh pengadilan mana pun"
    ],
    ans: 2,
    exp: "Korupsi disebut kejahatan luar biasa karena dampaknya meluas dan sistemik: merugikan keuangan negara, menghambat pembangunan, dan melanggar hak sosial-ekonomi masyarakat."
  },

  /* ======================= BELA NEGARA (20) ======================== */

  {
    id: "twk-bel-001", sub: "TWK", topic: "belanegara",
    q: "Seorang guru di daerah perbatasan mengajar dengan tekun dan menanamkan rasa cinta tanah air kepada murid-muridnya. Kegiatan tersebut merupakan bentuk bela negara karena …",
    opts: [
      "guru di perbatasan termasuk komponen utama pertahanan negara",
      "bela negara hanya berlaku bagi penduduk daerah perbatasan",
      "bela negara dapat diwujudkan melalui pengabdian sesuai profesi",
      "mengajar menggantikan kewajiban mengikuti pelatihan kemiliteran",
      "setiap pegawai otomatis menjadi anggota komponen cadangan"
    ],
    ans: 2,
    exp: "Keikutsertaan warga negara dalam bela negara dapat diwujudkan melalui pengabdian sesuai profesi. Guru yang mendidik dengan sungguh-sungguh turut membangun ketahanan bangsa."
  },
  {
    id: "twk-bel-002", sub: "TWK", topic: "belanegara",
    q: "Pernyataan yang paling tepat mengenai keikutsertaan warga negara dalam upaya pembelaan negara menurut UUD NRI Tahun 1945 adalah …",
    opts: [
      "merupakan hak sekaligus kewajiban setiap warga negara",
      "merupakan kewajiban khusus bagi prajurit angkatan bersenjata",
      "merupakan hak warga negara yang boleh tidak digunakan",
      "merupakan kewajiban bagi warga negara laki-laki dewasa saja",
      "merupakan tugas pemerintah yang tidak melibatkan warga sipil"
    ],
    ans: 0,
    exp: "UUD NRI Tahun 1945 menegaskan bahwa setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara. Bela negara bukan hanya urusan militer."
  },
  {
    id: "twk-bel-003", sub: "TWK", topic: "belanegara",
    q: "Peredaran narkoba lintas negara yang menyasar generasi muda dikategorikan sebagai ancaman …",
    opts: [
      "militer, karena dijalankan oleh jaringan lintas negara",
      "militer, karena merusak kondisi fisik generasi muda",
      "hibrida, karena selalu melibatkan tentara negara lain",
      "nonmiliter, karena tidak memakai kekuatan bersenjata tetapi membahayakan keselamatan bangsa",
      "nonmiliter, karena dampaknya hanya merugikan pelaku secara pribadi dan tidak menyangkut kepentingan bangsa"
    ],
    ans: 3,
    exp: "Ancaman nonmiliter tidak menggunakan kekuatan bersenjata, tetapi dapat membahayakan kedaulatan dan keselamatan bangsa. Narkoba merusak kualitas sumber daya manusia sehingga dampaknya tidak hanya pribadi."
  },
  {
    id: "twk-bel-004", sub: "TWK", topic: "belanegara",
    q: "Anda menerima pesan berantai yang menyebut suatu kelompok agama akan menyerang kampung sebelah, tanpa sumber yang jelas. Tindakan yang paling sesuai dengan semangat bela negara di ruang digital adalah …",
    opts: [
      "meneruskannya ke grup keluarga agar semua orang waspada",
      "menambahkan komentar agar pesan tersebut lebih meyakinkan",
      "menghapusnya lalu menuduh pengirim sebagai provokator di grup",
      "menyimpannya untuk disebarkan apabila situasi mulai memanas",
      "memeriksa kebenarannya ke sumber resmi dan tidak ikut menyebarkannya"
    ],
    ans: 4,
    exp: "Hoaks bernuansa SARA dapat memicu konflik dan mengancam persatuan. Sikap bela negara di ruang digital adalah memverifikasi informasi dan memutus rantai penyebarannya."
  },
  {
    id: "twk-bel-005", sub: "TWK", topic: "belanegara",
    q: "Seorang pegawai menerima surel yang mengaku dari bagian teknologi informasi dan meminta kata sandi akun dinasnya dengan alasan pemeliharaan sistem. Tindakan yang paling tepat adalah …",
    opts: [
      "membalas dengan kata sandi karena pengirim mengaku dari bagian resmi dan alasannya terdengar masuk akal",
      "tidak memberikan kata sandi dan melaporkan surel itu kepada pengelola keamanan informasi",
      "meneruskan surel tersebut kepada rekan agar mereka ikut menanggapi",
      "mengganti kata sandi lalu mengirimkan kata sandi yang lama",
      "menghapus surel itu tanpa memberi tahu siapa pun"
    ],
    ans: 1,
    exp: "Permintaan kata sandi melalui surel adalah ciri pengelabuan (phishing). Tidak memberikan data dan melaporkannya melindungi sistem instansi serta mencegah korban lain."
  },
  {
    id: "twk-bel-006", sub: "TWK", topic: "belanegara",
    q: "Laut di antara pulau-pulau Indonesia dipandang sebagai penghubung, bukan pemisah, sehingga seluruh wilayah darat, laut, dan udara merupakan satu kesatuan. Cara pandang tersebut dikenal sebagai …",
    opts: ["ketahanan nasional", "politik bebas aktif", "otonomi daerah", "kewaspadaan nasional", "wawasan nusantara"],
    ans: 4,
    exp: "Wawasan nusantara adalah cara pandang bangsa Indonesia tentang diri dan lingkungannya sebagai satu kesatuan wilayah, politik, ekonomi, sosial budaya, dan pertahanan keamanan."
  },
  {
    id: "twk-bel-007", sub: "TWK", topic: "belanegara",
    q: "Sebelum Deklarasi Djuanda, perairan di antara pulau-pulau Indonesia sebagian berstatus laut bebas. Makna terpenting deklarasi tersebut bagi keutuhan bangsa adalah …",
    opts: [
      "membuka seluruh perairan pedalaman Indonesia bagi pelayaran kapal perang semua negara",
      "memisahkan pengelolaan laut dari kewenangan negara",
      "menyatukan wilayah darat dan laut Indonesia sebagai satu kesatuan yang utuh",
      "menetapkan batas darat Indonesia dengan negara tetangga",
      "menyerahkan pengaturan laut kepada tiap-tiap pulau besar"
    ],
    ans: 2,
    exp: "Deklarasi Djuanda menyatakan bahwa laut di sekitar, di antara, dan di dalam kepulauan Indonesia adalah bagian dari wilayah negara, sehingga darat dan laut menjadi satu kesatuan."
  },
  {
    id: "twk-bel-008", sub: "TWK", topic: "belanegara",
    q: "Sistem pertahanan negara Indonesia bersifat semesta. Makna “semesta” dalam sistem tersebut adalah …",
    opts: [
      "mengandalkan sepenuhnya kekuatan persenjataan modern",
      "melibatkan seluruh warga negara, wilayah, dan sumber daya nasional",
      "bergantung pada pakta pertahanan dengan negara sahabat",
      "dijalankan oleh tentara saja di seluruh wilayah negara",
      "mewajibkan seluruh warga negara menjadi prajurit aktif"
    ],
    ans: 1,
    exp: "Pertahanan semesta melibatkan seluruh warga negara, wilayah, dan sumber daya nasional lainnya yang dipersiapkan secara dini serta diselenggarakan secara total, terpadu, dan terarah."
  },
  {
    id: "twk-bel-009", sub: "TWK", topic: "belanegara",
    q: "Dalam menghadapi ancaman militer, sistem pertahanan negara menempatkan Tentara Nasional Indonesia sebagai …",
    opts: [
      "komponen utama yang didukung komponen cadangan dan komponen pendukung",
      "komponen cadangan yang bertugas membantu kepolisian",
      "komponen pendukung bagi lembaga pemerintah di luar bidang pertahanan",
      "satu-satunya komponen tanpa keterlibatan warga negara",
      "komponen utama bersama organisasi kemasyarakatan"
    ],
    ans: 0,
    exp: "Untuk menghadapi ancaman militer, TNI ditempatkan sebagai komponen utama dengan didukung komponen cadangan dan komponen pendukung."
  },
  {
    id: "twk-bel-010", sub: "TWK", topic: "belanegara",
    q: "Seorang relawan menyisihkan waktu libur dan biaya sendiri untuk membantu evakuasi korban banjir di kabupaten tetangga. Nilai dasar bela negara yang paling menonjol dari tindakannya adalah …",
    opts: [
      "memiliki kemampuan awal bela negara",
      "setia pada Pancasila sebagai ideologi negara",
      "sadar berbangsa dan bernegara",
      "rela berkorban untuk bangsa dan negara",
      "cinta tanah air"
    ],
    ans: 3,
    exp: "Mengorbankan waktu, tenaga, dan biaya pribadi demi kepentingan sesama menunjukkan nilai rela berkorban untuk bangsa dan negara."
  },
  {
    id: "twk-bel-011", sub: "TWK", topic: "belanegara",
    q: "Sekelompok orang menyebarkan ajakan untuk mengganti dasar negara melalui forum daring tertutup. Ancaman nonmiliter tersebut terutama berdimensi …",
    opts: ["ekonomi", "ideologi", "sosial budaya", "teknologi", "keselamatan umum"],
    ans: 1,
    exp: "Upaya mengganti dasar negara menyasar keyakinan dasar bangsa, sehingga tergolong ancaman nonmiliter berdimensi ideologi meskipun disebarkan melalui sarana teknologi."
  },
  {
    id: "twk-bel-012", sub: "TWK", topic: "belanegara",
    q: "Suatu negara menghadapi serangan siber terhadap jaringan listriknya bersamaan dengan kampanye disinformasi dan penyusupan kelompok bersenjata di perbatasan. Pola ancaman seperti itu disebut ancaman …",
    opts: [
      "nonmiliter, karena memanfaatkan teknologi informasi",
      "militer, karena terjadi di wilayah perbatasan",
      "tradisional, karena dilakukan secara terbuka",
      "hibrida, karena memadukan ancaman militer dan nonmiliter",
      "laten, karena belum menimbulkan kerugian nyata"
    ],
    ans: 3,
    exp: "Ancaman hibrida adalah ancaman campuran yang memadukan cara militer dan nonmiliter, misalnya serangan bersenjata yang disertai serangan siber dan perang informasi."
  },
  {
    id: "twk-bel-013", sub: "TWK", topic: "belanegara",
    q: "Bagi seorang analis kebijakan di kementerian, wujud bela negara yang paling sesuai dengan profesinya adalah …",
    opts: [
      "menyusun rekomendasi kebijakan yang jujur dan berpihak pada kepentingan publik",
      "mengikuti latihan menembak pada setiap akhir pekan",
      "mengawal kunjungan pejabat ke daerah yang rawan",
      "memasang atribut kenegaraan di kendaraan pribadi sebagai tanda kecintaan kepada negara",
      "menghafal seluruh peraturan di bidang pertahanan"
    ],
    ans: 0,
    exp: "Bela negara bagi aparatur diwujudkan dengan menjalankan tugas secara profesional dan berintegritas. Kebijakan yang baik memperkuat kesejahteraan dan ketahanan bangsa."
  },
  {
    id: "twk-bel-014", sub: "TWK", topic: "belanegara",
    q: "Warga sebuah desa pesisir bergotong royong menanam mangrove untuk mencegah abrasi yang terus menggerus garis pantai. Kegiatan itu dapat dimaknai sebagai bela negara karena …",
    opts: [
      "menggantikan tugas aparat keamanan dalam menjaga wilayah perbatasan laut dari pihak asing",
      "dilakukan atas perintah langsung dari pemerintah pusat",
      "menjaga keutuhan wilayah dan kelestarian lingkungan bagi generasi mendatang",
      "menghasilkan pendapatan tambahan bagi kas desa",
      "menjadi syarat untuk memperoleh bantuan pemerintah"
    ],
    ans: 2,
    exp: "Menjaga lingkungan dan mencegah hilangnya daratan merupakan wujud cinta tanah air. Bela negara tidak selalu berupa kegiatan militer, tetapi juga kepedulian terhadap ruang hidup bangsa."
  },
  {
    id: "twk-bel-015", sub: "TWK", topic: "belanegara",
    q: "Seorang pegawai mengunggah swafoto di ruang kerjanya; di latar terlihat layar komputer yang menampilkan data kependudukan warga. Risiko utama tindakan itu bagi kepentingan negara dan masyarakat adalah …",
    opts: [
      "tersebarnya gambaran tata letak ruang kerja instansi",
      "menurunnya citra pegawai tersebut di mata rekan kerja",
      "munculnya rasa iri dari pegawai di unit lain",
      "terganggunya konsentrasi pegawai lain saat bekerja",
      "bocornya data pribadi warga yang dapat disalahgunakan pihak lain"
    ],
    ans: 4,
    exp: "Data kependudukan adalah data pribadi yang wajib dilindungi. Kebocorannya membuka peluang penipuan dan kejahatan siber sehingga melemahkan kepercayaan publik dan keamanan informasi."
  },
  {
    id: "twk-bel-016", sub: "TWK", topic: "belanegara",
    q: "Seorang mahasiswa berpendapat bahwa bela negara baru diperlukan ketika terjadi perang. Tanggapan yang paling tepat adalah …",
    opts: [
      "tepat, karena pada masa damai tidak ada ancaman terhadap negara yang perlu dihadapi warganya",
      "tepat, karena bela negara identik dengan mengangkat senjata",
      "kurang tepat, karena bela negara hanya menjadi tugas mahasiswa",
      "kurang tepat, karena bela negara juga dilakukan pada masa damai sesuai peran masing-masing",
      "kurang tepat, karena perang tidak mungkin terjadi lagi"
    ],
    ans: 3,
    exp: "Ancaman terhadap negara tidak hanya berupa perang. Pada masa damai, bela negara diwujudkan dengan belajar, bekerja, dan berkarya secara sungguh-sungguh sesuai peran masing-masing."
  },
  {
    id: "twk-bel-017", sub: "TWK", topic: "belanegara",
    q: "Pendekatan yang paling komprehensif untuk meredam bibit separatisme di suatu daerah adalah …",
    opts: [
      "menambah jumlah pasukan tanpa memperhatikan kesejahteraan warga",
      "membatasi seluruh akses informasi bagi penduduk daerah tersebut",
      "memindahkan seluruh penduduk ke daerah lain yang lebih aman",
      "membiarkan daerah tersebut mengatur diri tanpa kehadiran negara",
      "memadukan penegakan hukum, pemerataan pembangunan, dan dialog"
    ],
    ans: 4,
    exp: "Separatisme umumnya berakar pada ketidakadilan dan kesenjangan. Karena itu penanganannya memadukan penegakan hukum dengan pendekatan kesejahteraan dan dialog."
  },
  {
    id: "twk-bel-018", sub: "TWK", topic: "belanegara",
    q: "Ketergantungan tinggi pada impor bahan pangan pokok membuat suatu negara rentan ketika pasokan dunia terganggu. Upaya warga yang paling mendukung ketahanan nasional dalam hal ini adalah …",
    opts: [
      "menimbun bahan pokok sebanyak mungkin saat harga murah",
      "menolak seluruh produk pangan yang berasal dari luar negeri",
      "memanfaatkan ragam pangan lokal dan tidak memboroskan makanan",
      "menyebarkan kabar kelangkaan agar masyarakat segera berbelanja",
      "menunggu bantuan pangan pemerintah setiap kali harga naik"
    ],
    ans: 2,
    exp: "Ketahanan pangan diperkuat dengan diversifikasi pangan lokal dan pola konsumsi yang bijak. Menimbun atau menyebar kepanikan justru memperburuk keadaan."
  },
  {
    id: "twk-bel-019", sub: "TWK", topic: "belanegara",
    q: "Seorang pemuda mulai menutup diri, menganggap pemerintah sebagai musuh, dan membenarkan kekerasan atas nama keyakinan setelah mengikuti kajian daring tertentu. Langkah keluarga yang paling tepat adalah …",
    opts: [
      "mengusirnya dari rumah agar pahamnya tidak memengaruhi anggota keluarga yang lain",
      "mengajaknya berdialog dan meminta bantuan tokoh atau pihak berwenang bila perlu",
      "membiarkannya karena keyakinan merupakan urusan pribadi",
      "menyita seluruh perangkatnya tanpa penjelasan apa pun",
      "menyebarkan identitasnya di media sosial sebagai peringatan"
    ],
    ans: 1,
    exp: "Gejala awal radikalisme paling efektif ditangani dengan pendekatan persuasif dari lingkungan terdekat. Pengucilan atau pembiaran justru mendorong seseorang semakin jauh terpapar."
  },
  {
    id: "twk-bel-020", sub: "TWK", topic: "belanegara",
    q: "Indonesia terletak di antara dua benua dan dua samudra. Dari sudut pandang ketahanan nasional, posisi silang tersebut bermakna …",
    opts: [
      "peluang ekonomi sekaligus kerawanan yang menuntut kewaspadaan nasional",
      "jaminan keamanan karena dilindungi oleh negara-negara besar",
      "hambatan utama bagi perdagangan antarpulau di dalam negeri",
      "alasan untuk menutup diri dari lalu lintas internasional",
      "keuntungan mutlak yang tidak membawa risiko bagi kedaulatan"
    ],
    ans: 0,
    exp: "Posisi silang memberi keuntungan sebagai jalur perdagangan dunia, tetapi juga membuka kerawanan seperti penyelundupan dan pengaruh asing, sehingga menuntut kewaspadaan."
  },

  /* ================= PILAR NEGARA (22) ================= */

  {
    id: "twk-pil-001", sub: "TWK", topic: "pilar",
    q: "Setiap rancangan undang-undang harus sejalan dengan nilai-nilai Pancasila. Hal itu merupakan konsekuensi kedudukan Pancasila sebagai …",
    opts: [
      "sumber dari segala sumber hukum negara",
      "pandangan hidup dalam pergaulan sehari-hari",
      "perjanjian luhur para pendiri bangsa",
      "kepribadian yang membedakan dari bangsa lain",
      "pemersatu bangsa yang majemuk"
    ],
    ans: 0,
    exp: "Sebagai dasar negara, Pancasila menjadi sumber dari segala sumber hukum negara. Karena itu setiap peraturan perundang-undangan tidak boleh bertentangan dengan nilai-nilainya."
  },
  {
    id: "twk-pil-002", sub: "TWK", topic: "pilar",
    q: "Dalam kehidupan sehari-hari, seorang warga selalu menimbang apakah tindakannya adil dan tidak merugikan orang lain sebelum memutuskan sesuatu. Dalam hal ini Pancasila berfungsi sebagai …",
    opts: [
      "dasar negara yang mengatur penyelenggaraan pemerintahan",
      "sumber tertib hukum bagi peraturan perundang-undangan",
      "pandangan hidup yang menjadi pedoman sikap dan perilaku",
      "perjanjian luhur yang disepakati saat negara didirikan",
      "ideologi tertutup yang tidak menerima penafsiran baru"
    ],
    ans: 2,
    exp: "Sebagai pandangan hidup, Pancasila menjadi petunjuk arah bagi sikap dan perilaku warga dalam kehidupan sehari-hari."
  },
  {
    id: "twk-pil-003", sub: "TWK", topic: "pilar",
    q: "Sila-sila Pancasila merupakan satu kesatuan yang bulat dan tersusun hierarkis piramidal. Makna susunan tersebut adalah …",
    opts: [
      "sila kelima merupakan tujuan akhir sehingga pelaksanaannya boleh mengesampingkan sila lainnya",
      "setiap sila berdiri sendiri dan dapat dilaksanakan secara terpisah",
      "urutan sila dapat diubah sesuai dengan kebutuhan zaman",
      "sila yang lebih awal tidak memiliki kaitan dengan sila berikutnya",
      "sila pertama menjiwai sila-sila berikutnya, dan tiap sila dijiwai sila yang mendahuluinya"
    ],
    ans: 4,
    exp: "Dalam susunan hierarkis piramidal, sila pertama mendasari dan menjiwai sila kedua sampai kelima, dan setiap sila dijiwai oleh sila yang mendahuluinya sehingga tidak dapat dipisahkan."
  },
  {
    id: "twk-pil-004", fixed: true, sub: "TWK", topic: "pilar",
    q: "Warga sebuah RT berbeda pendapat mengenai penggunaan dana kas: sebagian ingin memperbaiki pos ronda, sebagian ingin membeli tenda. Ketua RT lalu mengundang warga untuk membahas dan memutuskannya bersama. Tindakan ketua RT paling mencerminkan sila …",
    opts: [
      "Ketuhanan Yang Maha Esa",
      "Kemanusiaan yang adil dan beradab",
      "Persatuan Indonesia",
      "Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan",
      "Keadilan sosial bagi seluruh rakyat Indonesia"
    ],
    ans: 3,
    exp: "Mengutamakan musyawarah dalam mengambil keputusan untuk kepentingan bersama merupakan pengamalan sila keempat."
  },
  {
    id: "twk-pil-005", fixed: true, sub: "TWK", topic: "pilar",
    q: "Sebuah rumah sakit menangani setiap pasien gawat darurat dengan sungguh-sungguh tanpa membedakan suku, agama, maupun asal daerahnya. Nilai Pancasila yang paling tercermin adalah sila …",
    opts: [
      "Ketuhanan Yang Maha Esa",
      "Kemanusiaan yang adil dan beradab",
      "Persatuan Indonesia",
      "Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan",
      "Keadilan sosial bagi seluruh rakyat Indonesia"
    ],
    ans: 1,
    exp: "Mengakui persamaan derajat serta memperlakukan manusia sesuai harkat dan martabatnya tanpa membeda-bedakan adalah pengamalan sila kedua."
  },
  {
    id: "twk-pil-006", sub: "TWK", topic: "pilar",
    q: "Perilaku berikut yang bertentangan dengan nilai sila kelima Pancasila adalah …",
    opts: [
      "menghormati hak orang lain atas hasil jerih payahnya",
      "bekerja keras untuk meningkatkan kesejahteraan bersama",
      "menghargai hasil karya orang lain yang bermanfaat",
      "bergaya hidup mewah dan boros di tengah masyarakat yang kekurangan",
      "memberi pertolongan agar orang lain dapat berdiri sendiri"
    ],
    ans: 3,
    exp: "Sila kelima menghendaki sikap adil, hemat, dan peduli terhadap sesama. Gaya hidup mewah dan boros bertentangan dengan semangat keadilan sosial."
  },
  {
    id: "twk-pil-007", fixed: true, sub: "TWK", topic: "pilar",
    q: "Seorang kepala daerah menyetujui pembangunan jalur transmisi listrik antarprovinsi yang melintasi wilayahnya karena menempatkan kepentingan nasional di atas kepentingan daerahnya sendiri. Sikap itu paling selaras dengan sila …",
    opts: [
      "Ketuhanan Yang Maha Esa",
      "Kemanusiaan yang adil dan beradab",
      "Persatuan Indonesia",
      "Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan",
      "Keadilan sosial bagi seluruh rakyat Indonesia"
    ],
    ans: 2,
    exp: "Menempatkan persatuan serta kepentingan bangsa dan negara di atas kepentingan pribadi, golongan, atau daerah merupakan pengamalan sila ketiga."
  },
  {
    id: "twk-pil-008", sub: "TWK", topic: "pilar",
    q: "Pancasila disebut sebagai ideologi terbuka. Makna yang tepat dari pernyataan itu adalah …",
    opts: [
      "nilai dasarnya tetap, sedangkan penjabarannya dapat dikembangkan sesuai dinamika zaman",
      "nilai dasarnya dapat diganti kapan saja sesuai dengan kehendak mayoritas seluruh warga negara",
      "setiap ideologi asing dapat diterima tanpa penyaringan",
      "penafsirannya ditentukan sepenuhnya oleh pihak yang berkuasa",
      "hanya berlaku bagi kelompok yang menyetujuinya"
    ],
    ans: 0,
    exp: "Sebagai ideologi terbuka, nilai dasar Pancasila bersifat tetap, sedangkan nilai instrumental dan praksisnya dapat dikembangkan secara kreatif mengikuti perkembangan zaman."
  },
  {
    id: "twk-pil-009", sub: "TWK", topic: "pilar",
    q: "UUD NRI Tahun 1945 hasil perubahan menyatakan bahwa kedaulatan berada di tangan rakyat dan dilaksanakan menurut Undang-Undang Dasar. Konsekuensi rumusan tersebut adalah …",
    opts: [
      "MPR tetap menjadi lembaga tertinggi negara yang melaksanakan kedaulatan rakyat sepenuhnya",
      "tiap lembaga negara menjalankan kedaulatan rakyat sesuai kewenangannya menurut UUD",
      "Presiden menjadi pemegang kedaulatan karena dipilih langsung oleh rakyat",
      "kedaulatan rakyat hanya dilaksanakan pada saat pemilihan umum",
      "DPR dapat mengubah Undang-Undang Dasar tanpa melibatkan lembaga lain"
    ],
    ans: 1,
    exp: "Setelah perubahan UUD, kedaulatan rakyat tidak lagi dilakukan sepenuhnya oleh MPR, tetapi dilaksanakan menurut UUD oleh lembaga-lembaga negara sesuai kewenangannya masing-masing."
  },
  {
    id: "twk-pil-010", sub: "TWK", topic: "pilar",
    q: "Seorang pejabat tinggi yang diduga melakukan tindak pidana tetap diperiksa dan diadili melalui proses peradilan seperti warga lainnya. Hal itu menunjukkan prinsip negara hukum, yaitu …",
    opts: [
      "pembagian kekuasaan negara",
      "pemerintahan oleh suara terbanyak",
      "kebebasan menyatakan pendapat",
      "pemilihan umum yang berkala",
      "persamaan kedudukan di hadapan hukum"
    ],
    ans: 4,
    exp: "Dalam negara hukum, setiap orang berkedudukan sama di hadapan hukum; jabatan tidak memberi kekebalan dari proses peradilan."
  },
  {
    id: "twk-pil-011", sub: "TWK", topic: "pilar",
    q: "Presiden mengajukan rancangan anggaran negara, DPR membahas dan memberi persetujuan, sedangkan BPK memeriksa pengelolaannya. Mekanisme tersebut menggambarkan prinsip …",
    opts: [
      "pemusatan kekuasaan pada lembaga eksekutif",
      "supremasi parlemen atas lembaga negara lainnya",
      "saling mengawasi dan mengimbangi antarlembaga negara",
      "pemisahan kekuasaan tanpa hubungan antarlembaga",
      "pendelegasian kewenangan pusat kepada daerah"
    ],
    ans: 2,
    exp: "Keterlibatan beberapa lembaga dalam siklus anggaran menunjukkan prinsip saling mengawasi dan mengimbangi (checks and balances) agar kekuasaan tidak disalahgunakan."
  },
  {
    id: "twk-pil-012", sub: "TWK", topic: "pilar",
    q: "Ciri yang menunjukkan bahwa Indonesia menganut sistem pemerintahan presidensial adalah …",
    opts: [
      "kepala pemerintahan dipegang perdana menteri yang dipilih parlemen",
      "kabinet dapat dijatuhkan parlemen melalui mosi tidak percaya",
      "kepala negara hanya berfungsi sebagai simbol pemersatu tanpa memegang kekuasaan pemerintahan",
      "Presiden dapat membubarkan parlemen kapan saja",
      "Presiden dipilih rakyat untuk masa jabatan tertentu dan menteri bertanggung jawab kepadanya"
    ],
    ans: 4,
    exp: "Dalam sistem presidensial, Presiden adalah kepala negara sekaligus kepala pemerintahan, dipilih untuk masa jabatan tetap, dan menteri bertanggung jawab kepada Presiden, bukan kepada parlemen."
  },
  {
    id: "twk-pil-013", sub: "TWK", topic: "pilar",
    q: "Ketika melakukan perubahan UUD 1945, MPR menyepakati sejumlah hal mendasar sebagai pegangan. Salah satu kesepakatan dasar tersebut adalah …",
    opts: [
      "mengubah bentuk negara kesatuan menjadi negara federal",
      "tidak mengubah Pembukaan UUD 1945",
      "mengganti sistem presidensial dengan sistem parlementer",
      "mempertahankan Penjelasan sebagai naskah yang terpisah",
      "mengganti seluruh naskah asli dengan naskah baru"
    ],
    ans: 1,
    exp: "Kesepakatan dasar perubahan UUD 1945 antara lain: tidak mengubah Pembukaan, mempertahankan NKRI, mempertegas sistem presidensial, memasukkan hal normatif dalam Penjelasan ke pasal-pasal, dan perubahan dilakukan secara adendum."
  },
  {
    id: "twk-pil-014", sub: "TWK", topic: "pilar",
    q: "Sebuah peraturan daerah kabupaten memuat ketentuan yang bertentangan dengan undang-undang. Berdasarkan asas hierarki peraturan perundang-undangan, ketentuan yang harus diikuti adalah …",
    opts: [
      "undang-undang, karena peraturan yang lebih tinggi mengesampingkan yang lebih rendah",
      "peraturan daerah, karena dibuat oleh pemerintah yang lebih memahami kondisi masyarakat setempat",
      "peraturan daerah, karena ditetapkan lebih akhir",
      "keduanya, bergantung pada pilihan pejabat pelaksana",
      "tidak satu pun, sampai diterbitkan peraturan yang baru"
    ],
    ans: 0,
    exp: "Menurut asas lex superior derogat legi inferiori, peraturan yang lebih rendah tidak boleh bertentangan dengan peraturan yang lebih tinggi."
  },
  {
    id: "twk-pil-015", sub: "TWK", topic: "pilar",
    q: "Dalam negara kesatuan yang menerapkan otonomi daerah, hubungan pemerintah pusat dan daerah yang tepat adalah …",
    opts: [
      "daerah memiliki kedaulatan sendiri seperti negara bagian",
      "pusat mengurus semua urusan tanpa penyerahan kepada daerah",
      "daerah bebas menjalin perjanjian pertahanan dengan negara lain tanpa persetujuan pusat",
      "daerah mengurus urusan yang diserahkan, sedangkan kedaulatan tetap pada negara",
      "pusat tidak berwenang mengawasi kebijakan daerah apa pun"
    ],
    ans: 3,
    exp: "Otonomi daerah adalah penyerahan urusan pemerintahan kepada daerah dalam kerangka negara kesatuan. Kedaulatan tidak terbagi dan daerah tetap berada dalam pembinaan serta pengawasan pusat."
  },
  {
    id: "twk-pil-016", sub: "TWK", topic: "pilar",
    q: "Sebuah pemerintah provinsi berencana mencetak mata uang sendiri untuk mendorong perdagangan lokal. Rencana tersebut tidak dapat dibenarkan karena …",
    opts: [
      "provinsi tidak diperbolehkan mengurus bidang perdagangan",
      "urusan moneter merupakan kewenangan pemerintah pusat",
      "belum ada persetujuan dari kabupaten dan kota di wilayahnya",
      "pencetakan uang memerlukan biaya yang sangat besar",
      "perdagangan lokal bukan termasuk urusan pemerintahan"
    ],
    ans: 1,
    exp: "Moneter dan fiskal nasional termasuk urusan pemerintahan absolut yang sepenuhnya menjadi kewenangan pemerintah pusat, bersama politik luar negeri, pertahanan, keamanan, yustisi, dan agama."
  },
  {
    id: "twk-pil-017", sub: "TWK", topic: "pilar",
    q: "Semboyan Bhinneka Tunggal Ika mengandung makna bahwa keberagaman bangsa Indonesia …",
    opts: [
      "diakui dan dihormati dalam ikatan persatuan",
      "harus dilebur menjadi satu budaya nasional",
      "merupakan sumber utama perpecahan bangsa",
      "hanya berlaku dalam hal suku dan bahasa",
      "perlu dibatasi agar tercapai keseragaman"
    ],
    ans: 0,
    exp: "Bhinneka Tunggal Ika bermakna berbeda-beda tetapi tetap satu: keberagaman dihormati sebagai kekayaan, bukan diseragamkan, dan diikat oleh persatuan."
  },
  {
    id: "twk-pil-018", sub: "TWK", topic: "pilar",
    q: "Sebuah sekolah negeri memberi kesempatan kepada setiap siswa untuk merayakan hari besar agamanya dan mengenalkan ragam budaya daerah dalam kegiatan sekolah. Kebijakan tersebut mencerminkan prinsip …",
    opts: [
      "menyeragamkan keyakinan demi ketertiban sekolah",
      "mengutamakan budaya kelompok terbesar di sekolah",
      "memisahkan siswa berdasarkan latar belakangnya",
      "menghargai perbedaan sebagai kekayaan dalam bingkai persatuan",
      "menghindari pembahasan tentang perbedaan"
    ],
    ans: 3,
    exp: "Memberi ruang yang setara bagi setiap agama dan budaya merupakan penerapan Bhinneka Tunggal Ika: perbedaan dihargai dan dirawat dalam kebersamaan."
  },
  {
    id: "twk-pil-019", sub: "TWK", topic: "pilar",
    q: "UUD NRI Tahun 1945 memuat ketentuan bahwa khusus mengenai bentuk Negara Kesatuan Republik Indonesia tidak dapat dilakukan perubahan. Makna ketentuan tersebut adalah …",
    opts: [
      "seluruh pasal Undang-Undang Dasar tidak dapat diubah lagi",
      "perubahan bentuk negara cukup dilakukan dengan undang-undang",
      "bentuk negara dapat diubah asalkan disetujui melalui referendum di tiap-tiap daerah",
      "hanya Presiden yang berwenang mengubah bentuk negara",
      "bentuk negara kesatuan dikecualikan dari objek perubahan Undang-Undang Dasar"
    ],
    ans: 4,
    exp: "Pasal-pasal UUD dapat diubah melalui mekanisme yang ditentukan, tetapi bentuk negara kesatuan secara tegas dikecualikan dari objek perubahan sebagai komitmen final para pembentuknya."
  },
  {
    id: "twk-pil-020", sub: "TWK", topic: "pilar",
    q: "Dalam sebuah musyawarah yang tidak mencapai mufakat, keputusan akhirnya diambil dengan suara terbanyak. Sikap pihak yang usulnya tidak diterima yang sesuai dengan nilai demokrasi Pancasila adalah …",
    opts: [
      "menolak melaksanakan karena tidak ikut menyetujui",
      "melaksanakan hanya bagian yang sesuai dengan usulnya",
      "menerima dan melaksanakan keputusan dengan penuh tanggung jawab",
      "mengajak pihak lain untuk menggagalkan keputusan",
      "keluar dari keanggotaan sebagai bentuk protes"
    ],
    ans: 2,
    exp: "Keputusan yang diambil secara sah mengikat semua pihak. Demokrasi Pancasila menuntut setiap peserta menerima dan melaksanakannya dengan iktikad baik dan rasa tanggung jawab."
  },
  {
    id: "twk-pil-021", sub: "TWK", topic: "pilar",
    q: "Kebebasan berpendapat dijamin konstitusi, tetapi pelaksanaannya dapat dibatasi dengan undang-undang. Tujuan pembatasan tersebut adalah …",
    opts: [
      "menjamin penghormatan atas hak dan kebebasan orang lain serta ketertiban umum",
      "melindungi pejabat pemerintah dari kritik masyarakat yang dianggap mengganggu kewibawaan",
      "mencegah warga terlibat dalam urusan politik",
      "memberi kewenangan tanpa batas kepada pemerintah",
      "menghapus hak tersebut bagi kelompok tertentu"
    ],
    ans: 0,
    exp: "Menurut UUD NRI Tahun 1945, pembatasan hak ditetapkan dengan undang-undang semata-mata untuk menjamin penghormatan atas hak orang lain dan memenuhi tuntutan yang adil sesuai moral, nilai agama, keamanan, dan ketertiban umum."
  },
  {
    id: "twk-pil-022", sub: "TWK", topic: "pilar",
    q: "Negara menjamin kemerdekaan tiap-tiap penduduk untuk memeluk agamanya dan beribadat menurut agama dan kepercayaannya. Sikap pegawai yang sejalan dengan jaminan tersebut adalah …",
    opts: [
      "mengajak rekan berpindah keyakinan agar suasana kerja seragam",
      "melarang kegiatan ibadah agama lain di lingkungan kerja",
      "mewajibkan semua pegawai mengikuti ibadah kelompok terbesar",
      "memberi kesempatan rekan beribadah sesuai keyakinannya tanpa mengganggu",
      "menghindari kerja sama dengan rekan yang berbeda agama"
    ],
    ans: 3,
    exp: "Jaminan kebebasan beragama diwujudkan dengan saling menghormati dan memberi kesempatan beribadah. Memaksakan keyakinan atau membatasi ibadah orang lain bertentangan dengan sila pertama."
  },

  /* ===================== BAHASA INDONESIA (18) ===================== */

  {
    id: "twk-bhs-001", sub: "TWK", topic: "bahasa",
    q: "<p>Penggunaan transportasi umum memberi banyak manfaat bagi kota. Kemacetan berkurang karena jumlah kendaraan pribadi di jalan menurun. Polusi udara pun dapat ditekan. Selain itu, warga dapat menghemat pengeluaran untuk bahan bakar dan parkir.</p>Ide pokok paragraf tersebut adalah …",
    opts: [
      "penyebab kemacetan di kota besar",
      "manfaat penggunaan transportasi umum bagi kota",
      "cara menghemat pengeluaran bahan bakar",
      "dampak polusi udara bagi warga kota",
      "menurunnya jumlah kendaraan pribadi"
    ],
    ans: 1,
    exp: "Kalimat pertama adalah kalimat utama; kalimat-kalimat berikutnya merinci manfaat transportasi umum. Jadi, ide pokoknya adalah manfaat penggunaan transportasi umum bagi kota."
  },
  {
    id: "twk-bhs-002", sub: "TWK", topic: "bahasa",
    q: "<p>Di Desa Sukamaju, petani yang menggunakan pupuk organik memperoleh hasil panen yang stabil dalam tiga musim terakhir. Tanah mereka tetap gembur dan biaya produksi lebih rendah. Sebaliknya, petani yang terus-menerus memakai pupuk kimia secara berlebihan mengeluhkan tanah yang mengeras dan biaya yang meningkat.</p>Simpulan yang paling tepat dari paragraf tersebut adalah …",
    opts: [
      "semua petani sebaiknya berhenti menggunakan pupuk apa pun",
      "pemakaian pupuk kimia selalu menurunkan hasil panen petani di semua daerah pertanian",
      "biaya produksi pertanian tidak dipengaruhi oleh jenis pupuk",
      "tanah yang mengeras disebabkan oleh musim kemarau panjang",
      "pupuk organik lebih menguntungkan bagi keberlanjutan usaha tani di desa itu"
    ],
    ans: 4,
    exp: "Paragraf membandingkan dua kelompok petani di satu desa. Simpulan yang sah tidak melampaui data: di desa itu, pupuk organik memberi hasil stabil, tanah gembur, dan biaya lebih rendah."
  },
  {
    id: "twk-bhs-003", sub: "TWK", topic: "bahasa",
    q: "Kalimat berikut yang merupakan kalimat efektif adalah …",
    opts: [
      "Para peserta diharapkan hadir tepat waktu.",
      "Para peserta-peserta diharapkan hadir tepat waktu.",
      "Bagi para peserta diharapkan hadir tepat waktu.",
      "Kepada para peserta diharapkan untuk hadir tepat pada waktunya.",
      "Semua para peserta diharapkan hadir tepat waktu."
    ],
    ans: 0,
    exp: "Kata “para” sudah bermakna jamak sehingga tidak perlu pengulangan atau kata “semua”. Kata depan “bagi” dan “kepada” di awal kalimat menghilangkan subjek."
  },
  {
    id: "twk-bhs-004", sub: "TWK", topic: "bahasa",
    q: "Perbaikan yang tepat agar kalimat “Dia naik ke atas panggung untuk menerima piala.” menjadi kalimat efektif adalah …",
    opts: [
      "Dia naik ke atas panggung demi untuk menerima piala.",
      "Dia menaiki ke atas panggung untuk menerima piala.",
      "Dia naik keatas panggung guna untuk menerima piala.",
      "Dia naik ke panggung untuk menerima piala.",
      "Dia ke atas naik panggung untuk menerima piala."
    ],
    ans: 3,
    exp: "“Naik” sudah mengandung makna ke atas, sehingga “naik ke atas” berlebihan (pleonasme). Bentuk “demi untuk” dan “guna untuk” juga mubazir."
  },
  {
    id: "twk-bhs-005", sub: "TWK", topic: "bahasa",
    q: "Penulisan huruf kapital yang tepat terdapat pada kalimat …",
    opts: [
      "Rapat itu dipimpin oleh seorang Gubernur.",
      "Ia berasal dari suku jawa dan fasih berbahasa Sunda.",
      "Rapat itu dipimpin oleh Gubernur Jawa Barat.",
      "Kami berlibur ke danau Toba pada Bulan Juni.",
      "Adik membeli Pisang Ambon di pasar."
    ],
    ans: 2,
    exp: "Huruf kapital dipakai pada nama jabatan yang diikuti nama tempat (Gubernur Jawa Barat). Yang benar lainnya: seorang gubernur, suku Jawa, Danau Toba, bulan Juni, dan pisang ambon (nama jenis)."
  },
  {
    id: "twk-bhs-006", sub: "TWK", topic: "bahasa",
    q: "Penulisan <i>di</i> yang tepat terdapat pada kalimat …",
    opts: [
      "Surat itu di simpan didalam lemari arsip.",
      "Surat itu disimpan didalam lemari arsip.",
      "Surat itu disimpan di dalam lemari arsip.",
      "Surat itu di simpan di dalam lemari arsip.",
      "Surat itu di-simpan di dalam lemari arsip."
    ],
    ans: 2,
    exp: "Awalan di- pada kata kerja pasif ditulis serangkai (disimpan), sedangkan kata depan di yang menunjukkan tempat ditulis terpisah (di dalam)."
  },
  {
    id: "twk-bhs-007", sub: "TWK", topic: "bahasa",
    q: "Penggunaan tanda koma yang tepat terdapat pada kalimat …",
    opts: [
      "Karena hujan deras, acara ditunda hingga sore hari.",
      "Acara ditunda hingga sore hari, karena hujan deras.",
      "Ia membeli pensil, buku dan penggaris.",
      "Dia bukan hanya pandai, melainkan, juga rajin.",
      "Pak, Lurah menghadiri rapat itu."
    ],
    ans: 0,
    exp: "Tanda koma dipakai untuk memisahkan anak kalimat yang mendahului induk kalimat. Koma tidak dipakai jika anak kalimat mengikuti induk kalimat, dan dalam perincian koma juga ditulis sebelum kata “dan”."
  },
  {
    id: "twk-bhs-008", sub: "TWK", topic: "bahasa",
    q: "<p>Pemerintah daerah berupaya <b>mengakselerasi</b> pembangunan jaringan internet di desa-desa.</p>Makna kata bercetak tebal pada kalimat tersebut adalah …",
    opts: ["menunda", "meninjau", "membiayai", "mengawasi", "mempercepat"],
    ans: 4,
    exp: "Akselerasi berarti percepatan; mengakselerasi berarti mempercepat."
  },
  {
    id: "twk-bhs-009", sub: "TWK", topic: "bahasa",
    q: "<p>Kebijakan baru itu masih menuai <b>polemik</b> di kalangan pengamat.</p>Makna kata bercetak tebal pada kalimat tersebut adalah …",
    opts: [
      "dukungan penuh dari berbagai pihak",
      "perdebatan terbuka mengenai suatu masalah",
      "kesepakatan setelah perundingan panjang",
      "penolakan yang disertai tindak kekerasan",
      "penjelasan resmi dari pihak berwenang"
    ],
    ans: 1,
    exp: "Polemik adalah perdebatan mengenai suatu masalah yang dikemukakan secara terbuka, misalnya melalui media massa."
  },
  {
    id: "twk-bhs-010", sub: "TWK", topic: "bahasa",
    q: "Kata penghubung yang tepat untuk melengkapi kalimat “Persediaan air bersih menipis … warga diminta berhemat.” adalah …",
    opts: ["padahal", "meskipun", "sedangkan", "sehingga", "seandainya"],
    ans: 3,
    exp: "Bagian kedua kalimat merupakan akibat dari bagian pertama, sehingga konjungsi yang tepat adalah “sehingga”."
  },
  {
    id: "twk-bhs-011", sub: "TWK", topic: "bahasa",
    q: "Penggunaan konjungsi antarkalimat yang tepat terdapat pada …",
    opts: [
      "Hujan turun sejak pagi. Sehingga kegiatan senam ditiadakan.",
      "Hujan turun sejak pagi. Dan kegiatan senam ditiadakan.",
      "Hujan turun sejak pagi. Karena kegiatan senam ditiadakan.",
      "Hujan turun sejak pagi. Sedangkan kegiatan senam ditiadakan.",
      "Hujan turun sejak pagi. Oleh karena itu, kegiatan senam ditiadakan."
    ],
    ans: 4,
    exp: "“Oleh karena itu” adalah konjungsi antarkalimat dan diikuti koma. “Sehingga”, “dan”, “karena”, serta “sedangkan” adalah konjungsi intrakalimat yang tidak dipakai untuk mengawali kalimat."
  },
  {
    id: "twk-bhs-012", fixed: true, sub: "TWK", topic: "bahasa",
    q: "<p>(1) Sampah plastik menjadi masalah serius di kawasan pesisir. (2) Plastik yang terbawa ke laut sulit terurai dan mencemari perairan. (3) Banyak biota laut mati karena menelan serpihan plastik. (4) Harga ikan di pasar tradisional bergantung pada musim. (5) Karena itu, pengurangan plastik sekali pakai perlu digalakkan.</p>Kalimat yang tidak padu dalam paragraf tersebut adalah kalimat nomor …",
    opts: ["(1)", "(2)", "(3)", "(4)", "(5)"],
    ans: 3,
    exp: "Paragraf membahas masalah sampah plastik di pesisir. Kalimat (4) tentang harga ikan tidak mendukung gagasan itu sehingga merusak kepaduan paragraf."
  },
  {
    id: "twk-bhs-013", sub: "TWK", topic: "bahasa",
    q: "Kata berimbuhan yang tepat untuk melengkapi kalimat “Panitia sedang … jadwal kegiatan agar tidak berbenturan.” adalah …",
    opts: ["menyelarasi", "diselaraskan", "menyelaraskan", "berselaras", "keselarasan"],
    ans: 2,
    exp: "Kalimat memerlukan kata kerja aktif transitif dengan objek “jadwal kegiatan”. Bentuk yang tepat adalah “menyelaraskan” (membuat menjadi selaras)."
  },
  {
    id: "twk-bhs-014", sub: "TWK", topic: "bahasa",
    q: "Bentuk kata berimbuhan yang tepat terdapat pada kalimat …",
    opts: [
      "Panitia berupaya menyukseskan kegiatan donor darah.",
      "Panitia berupaya mensukseskan kegiatan donor darah.",
      "Setiap pegawai wajib mentaati prosedur yang berlaku.",
      "Ketua RT mengkoordinasi kegiatan ronda malam.",
      "Ia berhasil merubah kebiasaan buruknya."
    ],
    ans: 0,
    exp: "Kata dasar berawal huruf k, p, s, dan t luluh jika mendapat awalan me-: menyukseskan, menaati, mengoordinasi. Kata dasar “ubah” menjadi “mengubah”, bukan “merubah”."
  },
  {
    id: "twk-bhs-015", sub: "TWK", topic: "bahasa",
    q: "Penulisan kata serapan yang seluruhnya tepat terdapat pada kalimat …",
    opts: [
      "Hasil analisa itu disampaikan dalam rapat kordinasi.",
      "Hasil analisis itu disampaikan dalam rapat koordinasi.",
      "Ia menerima kwitansi setelah membayar di apotik.",
      "Kegiatan itu dilaksanakan sesuai jadual dan sistim yang berlaku.",
      "Petugas memeriksa ijasah dan foto kopi berkas pelamar."
    ],
    ans: 1,
    exp: "Bentuk baku: analisis, koordinasi, kuitansi, apotek, jadwal, sistem, ijazah, dan fotokopi."
  },
  {
    id: "twk-bhs-016", sub: "TWK", topic: "bahasa",
    q: "Kalimat yang memiliki unsur subjek dan predikat secara lengkap adalah …",
    opts: [
      "Dalam pembangunan jembatan itu menghabiskan dana yang besar.",
      "Dengan pembangunan jembatan itu menghabiskan dana yang besar.",
      "Bagi pembangunan jembatan yang menghabiskan dana besar.",
      "Pembangunan jembatan itu menghabiskan dana yang besar.",
      "Jembatan yang dibangun dengan dana yang besar itu."
    ],
    ans: 3,
    exp: "“Pembangunan jembatan itu” berfungsi sebagai subjek dan “menghabiskan” sebagai predikat. Kalimat lain kehilangan subjek karena diawali kata depan, atau belum berpredikat."
  },
  {
    id: "twk-bhs-017", sub: "TWK", topic: "bahasa",
    q: "<p>Curah hujan yang tinggi menyebabkan sungai meluap. Saluran air yang tersumbat sampah memperparah genangan. Selain itu, berkurangnya daerah resapan membuat air sulit meresap ke dalam tanah. Itulah beberapa faktor penyebab banjir di kota tersebut.</p>Berdasarkan letak kalimat utamanya, paragraf tersebut termasuk paragraf …",
    opts: [
      "deduktif",
      "induktif",
      "campuran (deduktif-induktif)",
      "ineratif",
      "naratif tanpa kalimat utama"
    ],
    ans: 1,
    exp: "Kalimat utama terletak di akhir paragraf sebagai simpulan dari rincian sebelumnya, sehingga paragraf tersebut bersifat induktif."
  },
  {
    id: "twk-bhs-018", sub: "TWK", topic: "bahasa",
    q: "<p>Perusahaan rintisan itu akhirnya <b>gulung tikar</b> setelah kehilangan investor utamanya.</p>Makna ungkapan bercetak tebal pada kalimat tersebut adalah …",
    opts: ["bangkrut", "berpindah kantor", "berganti pemilik", "mengurangi pegawai", "menunda produksi"],
    ans: 0,
    exp: "Ungkapan “gulung tikar” berarti bangkrut atau menutup usaha karena merugi."
  }

]);
